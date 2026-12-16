package com.findit.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Column;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;
import java.time.LocalDateTime;
import jakarta.persistence.PrePersist;
import java.time.LocalDate;
@Entity
@Table(name = "claims")
public class Claim {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@ManyToOne
	@JoinColumn(name = "item_id", nullable = false)
	private Item item;
	@ManyToOne
	@JoinColumn(name = "user_id", nullable = false)
	private User user;
	
	@Column
	private LocalDate lostDate;

	@Column
	private String identifyingDetails;

	@Column(length = 500)
	private String additionalMessage;

	@Column(length = 1000)
	private String attachmentUrl;
	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private ClaimStatus status = ClaimStatus.PENDING;
	@Column(nullable = false, updatable = false)
	private LocalDateTime createdAt;
	
	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private PhoneShareStatus finderPhoneShareStatus =
	        PhoneShareStatus.NOT_REQUESTED;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private PhoneShareStatus claimantPhoneShareStatus =
	        PhoneShareStatus.NOT_REQUESTED;
	
	@PrePersist
	public void setCreatedAt() {
	    this.createdAt = LocalDateTime.now();
	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public Item getItem() {
		return item;
	}
	public void setItem(Item item) {
		this.item = item;
	}
	public User getUser() {
		return user;
	}
	public void setUser(User user) {
		this.user = user;
	}
	public LocalDate getLostDate() {
	    return lostDate;
	}

	public void setLostDate(LocalDate lostDate) {
	    this.lostDate = lostDate;
	}

	public String getIdentifyingDetails() {
	    return identifyingDetails;
	}

	public void setIdentifyingDetails(String identifyingDetails) {
	    this.identifyingDetails = identifyingDetails;
	}

	public String getAdditionalMessage() {
	    return additionalMessage;
	}

	public void setAdditionalMessage(String additionalMessage) {
	    this.additionalMessage = additionalMessage;
	}

	public String getAttachmentUrl() {
	    return attachmentUrl;
	}

	public void setAttachmentUrl(String attachmentUrl) {
	    this.attachmentUrl = attachmentUrl;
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
	public PhoneShareStatus getFinderPhoneShareStatus() {
	    return finderPhoneShareStatus;
	}

	public void setFinderPhoneShareStatus(PhoneShareStatus finderPhoneShareStatus) {
	    this.finderPhoneShareStatus = finderPhoneShareStatus;
	}

	public PhoneShareStatus getClaimantPhoneShareStatus() {
	    return claimantPhoneShareStatus;
	}

	public void setClaimantPhoneShareStatus(PhoneShareStatus claimantPhoneShareStatus) {
	    this.claimantPhoneShareStatus = claimantPhoneShareStatus;
	}
}
