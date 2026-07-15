package com.aka.gifting.dto;


public class LoginResponse {
    private String token;
    private String username;
    private String email;
    private String fullName;
    private String role;


    public LoginResponse() {
    }

    public LoginResponse(String token, String username, String email, String fullName, String role) {
        this.token = token;
        this.username = username;
        this.email = email;
        this.fullName = fullName;
        this.role = role;
    }

    public String getToken() {
        return this.token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getUsername() {
        return this.username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return this.email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getFullName() {
        return this.fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getRole() {
        return this.role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public static LoginResponseBuilder builder() {
        return new LoginResponseBuilder();
    }

    public static class LoginResponseBuilder {
        private String token;
        private String username;
        private String email;
        private String fullName;
        private String role;
        public LoginResponseBuilder token(String token) {
            this.token = token;
            return this;
        }
        public LoginResponseBuilder username(String username) {
            this.username = username;
            return this;
        }
        public LoginResponseBuilder email(String email) {
            this.email = email;
            return this;
        }
        public LoginResponseBuilder fullName(String fullName) {
            this.fullName = fullName;
            return this;
        }
        public LoginResponseBuilder role(String role) {
            this.role = role;
            return this;
        }
        public LoginResponse build() {
            return new LoginResponse(this.token, this.username, this.email, this.fullName, this.role);
        }
    }
}
