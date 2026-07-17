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

    @Column(nullable = true)
    private String phone;

    @Column(nullable = true)
    private String company;

    @Column(nullable = true, length = 1000)
    private String address;

    @Column(nullable = true)
    private String joinedDate;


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

    public AdminUser(Long id, String username, String password, String fullName, String email, Role role, String phone, String company, String address, String joinedDate) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.phone = phone;
        this.company = company;
        this.address = address;
        this.joinedDate = joinedDate;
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

    public String getPhone() {
        return this.phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getCompany() {
        return this.company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getAddress() {
        return this.address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getJoinedDate() {
        return this.joinedDate;
    }

    public void setJoinedDate(String joinedDate) {
        this.joinedDate = joinedDate;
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
        private String phone;
        private String company;
        private String address;
        private String joinedDate;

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
        public AdminUserBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }
        public AdminUserBuilder company(String company) {
            this.company = company;
            return this;
        }
        public AdminUserBuilder address(String address) {
            this.address = address;
            return this;
        }
        public AdminUserBuilder joinedDate(String joinedDate) {
            this.joinedDate = joinedDate;
            return this;
        }
        public AdminUser build() {
            return new AdminUser(this.id, this.username, this.password, this.fullName, this.email, this.role, this.phone, this.company, this.address, this.joinedDate);
        }
    }
}

