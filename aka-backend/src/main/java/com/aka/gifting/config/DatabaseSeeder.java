package com.aka.gifting.config;

import com.aka.gifting.entity.*;
import com.aka.gifting.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.ArrayList;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final ProductImageRepository productImageRepository;
    private final ProjectRepository projectRepository;
    private final ProjectGalleryRepository projectGalleryRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdminUser();
        seedCategories();
        seedProducts();
        seedProjects();
    }

    private void seedAdminUser() {
        if (!adminUserRepository.existsByUsername("admin")) {
            AdminUser admin = AdminUser.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("admin123"))
                    .fullName("AKA Admin")
                    .email("admin@aka-gifts.com")
                    .role(Role.ROLE_ADMIN)
                    .build();
            adminUserRepository.save(admin);
            System.out.println("Default admin user created successfully (username: admin, password: admin123)");
        }
    }

    private void seedCategories() {
        if (categoryRepository.count() == 0) {
            saveCategory("Water Bottles", "water-bottles", "Eco-friendly, vacuum-insulated temperature control flasks and copper bottles.");
            saveCategory("Laptop Bags", "laptop-bags", "Premium corporate and professional bags with customized corporate branding.");
            saveCategory("Apparel", "apparel", "High-quality hoodies, polo t-shirts, and hats customized with corporate logos.");
            saveCategory("Diaries & Pens", "diaries-pens", "Elegant vegan leather planners, notebooks, and executive brass pens.");
            saveCategory("Mugs & Drinkware", "mugs-drinkware", "Premium ceramic mugs, bamboo tumblers, and double-wall glass drinkware.");
            System.out.println("Default merchandise categories seeded successfully");
        }
    }

    private void saveCategory(String name, String slug, String description) {
        Category category = Category.builder()
                .name(name)
                .slug(slug)
                .description(description)
                .build();
        categoryRepository.save(category);
    }

    private void seedProducts() {
        if (productRepository.count() == 0) {
            Category waterBottles = categoryRepository.findBySlug("water-bottles").orElse(null);
            Category laptopBags = categoryRepository.findBySlug("laptop-bags").orElse(null);
            Category apparel = categoryRepository.findBySlug("apparel").orElse(null);
            Category diariesPens = categoryRepository.findBySlug("diaries-pens").orElse(null);
            Category mugsDrinkware = categoryRepository.findBySlug("mugs-drinkware").orElse(null);

            if (waterBottles != null) {
                saveProduct(
                    "Insulated Thermal Hydration Flask",
                    "A premium double-wall insulated water flask that keeps drinks hot for 12 hours or cold for 24 hours. Features a sleek minimalist design suitable for premium branding.",
                    50,
                    true,
                    "Premium 18/8 Stainless Steel, Bamboo cap accents",
                    "Double-wall vacuum insulation; 18/8 food-grade stainless steel; BPA-free leakproof lid; Scratch-resistant powder coating",
                    waterBottles,
                    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop"
                );
            }

            if (laptopBags != null) {
                saveProduct(
                    "Sanchika® Commuter Tech Backpack",
                    "A high-quality professional laptop backpack designed with water-resistant fabric, heavy-duty metallic zippers, and comfortable breathable mesh shoulder pads. Fits up to 16\" laptops.",
                    25,
                    true,
                    "Recycled PET Fabric, Premium PU Vegan Leather, Metallic hardware",
                    "Padded 16\" Laptop Compartment; Premium Vegan Leather Base; Water-resistant coating with YKK zippers; Luggage pass-through strap",
                    laptopBags,
                    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop"
                );

                saveProduct(
                    "Bespoke Premium Onboarding Welcome Kit",
                    "The ultimate new hire welcome package designed to impress from Day 1. Comes packed with executive accessories, customizable presentation boxes, and premium branding placements.",
                    10,
                    true,
                    "Recycled Cardboard presentation box, Foam cushioning inserts",
                    "Premium customizable rigid box; Full multi-item custom branding; Handwritten customized greeting cards; Individual courier tracking enabled",
                    laptopBags,
                    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop"
                );
            }

            if (apparel != null) {
                saveProduct(
                    "Classic Organic Pima Polo Tee",
                    "Premium soft Pima cotton polo shirts tailored for comfort and durability. Double-stitched seams and reactive dyeing ensure the garment holds its shape and rich color through numerous washes.",
                    100,
                    true,
                    "100% Organic Pima Cotton",
                    "100% Certified Organic Pima Cotton; Pre-shrunk luxury weave; Side-seam ventilation; Reinforced placket with pearl buttons",
                    apparel,
                    "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=800&auto=format&fit=crop"
                );
            }

            if (diariesPens != null) {
                saveProduct(
                    "A5 Vegan Leather Notebook & Brass Pen Duo",
                    "A classic set comprising a hand-stitched vegan leather diary with lined wood-free cream sheets, paired beautifully with a heavy-weight executive ballpoint pen crafted from solid brass.",
                    50,
                    true,
                    "Eco-friendly PU Leather, FSC certified paper, Solid Brass",
                    "Handstitched vegan leather cover; 120gsm ink-proof cream sheets; Expandable inner back pocket; Engravable Solid Brass Pen",
                    diariesPens,
                    "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=800&auto=format&fit=crop"
                );
            }

            if (mugsDrinkware != null) {
                saveProduct(
                    "Double-Wall Borosilicate Coffee Tumbler",
                    "Keep your brew piping hot and fingers perfectly cool with our borosilicate glass tumbler, fitted with a custom printed heat-insulated silicone grip sleeve and an eco-friendly bamboo lid.",
                    100,
                    true,
                    "Borosilicate Glass, Organic Matured Bamboo, Food-grade Silicone",
                    "Heat-resistant borosilicate glass; Double-wall thermal comfort; Splash-proof raw bamboo press-fit lid; Custom printed silicone sleeve",
                    mugsDrinkware,
                    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop"
                );
            }

            System.out.println("Default products and images seeded successfully");
        }
    }

    private void saveProduct(String name, String description, Integer minimumOrder, boolean custom, String materials, String features, Category cat, String imageUrl) {
        Product product = Product.builder()
                .name(name)
                .description(description)
                .minimumOrder(minimumOrder)
                .customizationAvailable(custom)
                .materials(materials)
                .features(features)
                .category(cat)
                .build();
        Product saved = productRepository.save(product);

        ProductImage img = ProductImage.builder()
                .imageUrl(imageUrl)
                .isPrimary(true)
                .product(saved)
                .build();
        productImageRepository.save(img);
    }

    private void seedProjects() {
        if (projectRepository.count() == 0) {
            saveProject(
                "Google",
                "Global Tech Retreat Welcome Swag",
                "Provided 1,500 fully customized welcome boxes for a Fortune 500 tech company's annual retreat. The kit included custom-embroidered Pima cotton hoodies, engraved stainless steel water flasks, and sleek matching tech-commuter backpacks.",
                "Tech & Startups",
                1500,
                "October 2025",
                "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop"
            );

            saveProject(
                "St. Jude Hospital",
                "Hospital Network Appreciation Gift Kits",
                "Designed and distributed high-end healthcare appreciation hampers to 4,500 frontline medical professionals. Included double-wall insulated coffee tumblers, specialized travel bags, and custom laser-etched notebooks.",
                "Healthcare & Biotech",
                4500,
                "December 2025",
                "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
            );

            saveProject(
                "Goldman Sachs",
                "Executive Onboarding Welcome Package",
                "Curated bespoke vegan leather diaries, premium heavy-weight metal brass pens, and vacuum flasks inside dynamic luxury wooden boxes for a leading international banking network's private partner program.",
                "Corporate & Finance",
                350,
                "January 2026",
                "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=800&auto=format&fit=crop"
            );

            System.out.println("Default corporate case study projects seeded successfully");
        }
    }

    private void saveProject(String client, String title, String desc, String industry, Integer qty, String completion, String coverUrl) {
        Project project = Project.builder()
                .clientName(client)
                .title(title)
                .description(desc)
                .industry(industry)
                .quantity(qty)
                .completionDate(completion)
                .coverImageUrl(coverUrl)
                .build();
        Project saved = projectRepository.save(project);

        ProjectGallery gall = ProjectGallery.builder()
                .imageUrl(coverUrl)
                .project(saved)
                .build();
        projectGalleryRepository.save(gall);
    }


    public DatabaseSeeder(AdminUserRepository adminUserRepository, CategoryRepository categoryRepository, ProductRepository productRepository, ProductImageRepository productImageRepository, ProjectRepository projectRepository, ProjectGalleryRepository projectGalleryRepository, PasswordEncoder passwordEncoder) {
        this.adminUserRepository = adminUserRepository;
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.productImageRepository = productImageRepository;
        this.projectRepository = projectRepository;
        this.projectGalleryRepository = projectGalleryRepository;
        this.passwordEncoder = passwordEncoder;
    }
}
