package com.findit.dto;

import java.time.LocalDateTime;

public class UserProfileResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String profileImageUrl;
    private String role;
    private LocalDateTime createdAt;
    private String targetPhoneShareStatus;
    private String myPhoneShareStatus;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getProfileImageUrl() {
        return profileImageUrl;
    }

    public void setProfileImageUrl(String profileImageUrl) {
        this.profileImageUrl = profileImageUrl;
    }
    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    public String getTargetPhoneShareStatus() {
        return targetPhoneShareStatus;
    }

    public void setTargetPhoneShareStatus(String targetPhoneShareStatus) {
        this.targetPhoneShareStatus = targetPhoneShareStatus;
    }

    public String getMyPhoneShareStatus() {
        return myPhoneShareStatus;
    }

    public void setMyPhoneShareStatus(String myPhoneShareStatus) {
        this.myPhoneShareStatus = myPhoneShareStatus;
    }
}