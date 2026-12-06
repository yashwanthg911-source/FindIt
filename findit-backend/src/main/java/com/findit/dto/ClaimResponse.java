package com.findit.dto;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.findit.entity.ClaimStatus;

public class ClaimResponse {
	private Long id;
	private Long itemId;
	private String itemName;
	private String category;
	private String location;
	private String imageUrl;
	private LocalDate itemDate;
	private Long userId;
	private String userName;
	private String verificationDetails;
	private ClaimStatus status;
	private LocalDateTime createdAt;
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public Long getItemId() {
		return itemId;
	}
	public void setItemId(Long itemId) {
		this.itemId = itemId;
	}
	public String getItemName() {
		return itemName;
	}
	public void setItemName(String itemName) {
		this.itemName = itemName;
	}
	public Long getUserId() {
		return userId;
	}
	public void setUserId(Long userId) {
		this.userId = userId;
	}
	public String getUserName() {
		return userName;
	}
	public void setUserName(String userName) {
		this.userName = userName;
	}
	public String getVerificationDetails() {
		return verificationDetails;
	}
	public void setVerificationDetails(String verificationDetails) {
		this.verificationDetails = verificationDetails;
	}
	public ClaimStatus getStatus() {
		return status;
	}
	public void setStatus(ClaimStatus status) {
		this.status = status;
	}
	public LocalDateTime getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}
	public String getCategory() {
	    return category;
	}

	public void setCategory(String category) {
	    this.category = category;
	}

	public String getLocation() {
	    return location;
	}

	public void setLocation(String location) {
	    this.location = location;
	}

	public String getImageUrl() {
	    return imageUrl;
	}

	public void setImageUrl(String imageUrl) {
	    this.imageUrl = imageUrl;
	}

	public LocalDate getItemDate() {
	    return itemDate;
	}

	public void setItemDate(LocalDate itemDate) {
	    this.itemDate = itemDate;
	}
}
