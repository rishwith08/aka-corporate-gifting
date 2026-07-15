package com.aka.gifting.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "admin_users")
public class AdminUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false, unique = true)
    private String email;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;


    public AdminUser() {
    }

    public AdminUser(Long id, String username, String password, String fullName, String email, Role role) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
    }

    public Long getId() {
        return this.id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return this.username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return this.password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getFullName() {
        return this.fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return this.email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Role getRole() {
        return this.role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public static AdminUserBuilder builder() {
        return new AdminUserBuilder();
    }

    public static class AdminUserBuilder {
        private Long id;
        private String username;
        private String password;
        private String fullName;
        private String email;
        private Role role;
        public AdminUserBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public AdminUserBuilder username(String username) {
            this.username = username;
            return this;
        }
        public AdminUserBuilder password(String password) {
            this.password = password;
            return this;
        }
        public AdminUserBuilder fullName(String fullName) {
            this.fullName = fullName;
            return this;
        }
        public AdminUserBuilder email(String email) {
            this.email = email;
            return this;
        }
        public AdminUserBuilder role(Role role) {
            this.role = role;
            return this;
        }
        public AdminUser build() {
            return new AdminUser(this.id, this.username, this.password, this.fullName, this.email, this.role);
        }
    }
}
