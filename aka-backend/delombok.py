import os
import re

JAVA_DIR = "src/main/java"

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # 1. Remove Lombok imports
    content = re.sub(r'import\s+lombok\.[^;]+;\n', '', content)
    
    # 2. Extract class name
    class_match = re.search(r'public\s+(class|interface)\s+(\w+)', content)
    if not class_match:
        return
    class_name = class_match.group(2)
    is_interface = class_match.group(1) == 'interface'

    if is_interface:
        new_content = content
    else:
        # Check annotations
        has_data = '@Data' in content
        has_getter = '@Getter' in content or has_data
        has_setter = '@Setter' in content or has_data
        has_no_args = '@NoArgsConstructor' in content
        has_all_args = '@AllArgsConstructor' in content
        has_req_args = '@RequiredArgsConstructor' in content
        has_builder = '@Builder' in content

        # Remove annotations
        content = re.sub(r'@Data\s*\n?', '', content)
        content = re.sub(r'@Getter\s*\n?', '', content)
        content = re.sub(r'@Setter\s*\n?', '', content)
        content = re.sub(r'@NoArgsConstructor\s*\n?', '', content)
        content = re.sub(r'@AllArgsConstructor\s*\n?', '', content)
        content = re.sub(r'@RequiredArgsConstructor\s*\n?', '', content)
        content = re.sub(r'@Builder\s*\n?', '', content)

        # Parse fields
        # match structure: private [final] Type name [= default];
        field_pattern = re.compile(r'^\s*(private|protected|public)\s+(final\s+)?([\w<>\[\]?,\s]+)\s+(\w+)\s*(?:=|;)', re.MULTILINE)
        fields = []
        for match in field_pattern.finditer(content):
            Modifier_or_vis = match.group(1)
            is_final = bool(match.group(2))
            field_type = match.group(3).strip()
            field_name = match.group(4).strip()
            if "static" in Modifier_or_vis or "static" in field_type:
                continue
            fields.append({"type": field_type, "name": field_name, "final": is_final})

        # Generate methods
        methods = []

        # Constructors
        if has_no_args:
            methods.append(f"    public {class_name}() {{\n    }}")
        if has_all_args and fields:
            params = ", ".join([f"{f['type']} {f['name']}" for f in fields])
            assign = "".join([f"\n        this.{f['name']} = {f['name']};" for f in fields])
            methods.append(f"    public {class_name}({params}) {{{assign}\n    }}")
        if has_req_args:
            req_fields = [f for f in fields if f['final']]
            if req_fields:
                params = ", ".join([f"{f['type']} {f['name']}" for f in req_fields])
                assign = "".join([f"\n        this.{f['name']} = {f['name']};" for f in req_fields])
                methods.append(f"    public {class_name}({params}) {{{assign}\n    }}")

        # Getters and Setters
        for f in fields:
            cap_name = f['name'][0].upper() + f['name'][1:]
            if has_getter:
                prefix = "is" if f['type'].lower() == "boolean" and not f['name'].startswith("is") else "get"
                methods.append(f"    public {f['type']} {prefix}{cap_name}() {{\n        return this.{f['name']};\n    }}")
            if has_setter and not f['final']:
                methods.append(f"    public void set{cap_name}({f['type']} {f['name']}) {{\n        this.{f['name']} = {f['name']};\n    }}")

        # Basic Builder
        if has_builder:
            methods.append(f"    public static {class_name}Builder builder() {{\n        return new {class_name}Builder();\n    }}")
            builder_class = [f"    public static class {class_name}Builder {{"]
            for f in fields:
                builder_class.append(f"        private {f['type']} {f['name']};")
            for f in fields:
                builder_class.append(f"        public {class_name}Builder {f['name']}({f['type']} {f['name']}) {{\n            this.{f['name']} = {f['name']};\n            return this;\n        }}")
            builder_class.append(f"        public {class_name} build() {{\n            return new {class_name}(" + ", ".join([f"this.{f['name']}" for f in fields]) + ");\n        }}")
            builder_class.append("    }")
            methods.append("\n".join(builder_class))

            # Need all-args constructor for builder if not present
            if not has_all_args:
                params = ", ".join([f"{f['type']} {f['name']}" for f in fields])
                assign = "".join([f"\n        this.{f['name']} = {f['name']};" for f in fields])
                methods.append(f"    public {class_name}({params}) {{{assign}\n    }}")

        # Insert methods before last closing brace
        if methods:
            code_to_add = "\n\n" + "\n\n".join(methods) + "\n"
            last_brace = content.rfind('}')
            new_content = content[:last_brace] + code_to_add + content[last_brace:]
        else:
            new_content = content

    if new_content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Processed: {filepath}")

for root, _, files in os.walk(JAVA_DIR):
    for fn in files:
        if fn.endswith(".java"):
            process_file(os.path.join(root, fn))
