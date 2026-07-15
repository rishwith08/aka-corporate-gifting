import os
import re

JAVA_DIR = "src/main/java"

for root, _, files in os.walk(JAVA_DIR):
    for fn in files:
        if fn.endswith(".java"):
            fp = os.path.join(root, fn)
            with open(fp, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # fix .Default left from @Builder.Default
            content = re.sub(r'^\s*\.Default\s*\n', '', content, flags=re.MULTILINE)
            
            # fix double brace in the builder build method
            content = content.replace("        }}\n    }\n}", "        }\n    }\n}")
            
            with open(fp, 'w', encoding='utf-8') as f:
                f.write(content)
