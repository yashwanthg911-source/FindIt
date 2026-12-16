package com.findit.service;
import com.findit.dto.UserProfileResponse;
import org.springframework.stereotype.Service;


import com.findit.dto.ClaimRequest;
import com.findit.dto.ClaimResponse;
import com.findit.repository.ClaimRepository;
import com.findit.repository.ItemRepository;
import com.findit.repository.UserRepository;
import com.findit.entity.Claim;
import com.findit.entity.ClaimStatus;
import com.findit.entity.Item;
import com.findit.entity.ReportType;
import com.findit.entity.User;
import com.findit.entity.ItemStatus;
import com.findit.entity.PhoneShareStatus;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;
@Service
public class ClaimService {
	 private final ClaimRepository claimRepository;
	    private final ItemRepository itemRepository;
	    private final UserRepository userRepository;

	    public ClaimService(
	            ClaimRepository claimRepository,
	            ItemRepository itemRepository,
	            UserRepository userRepository) {

	        this.claimRepository = claimRepository;
	        this.itemRepository = itemRepository;
	        this.userRepository = userRepository;
	    }
	    
	    public UserProfileResponse getConnectedProfile(
	            Long claimId, Long loggedInUserId) {

	        Claim claim = claimRepository.findById(claimId)
	                .orElseThrow(() -> new ResponseStatusException(
	                        HttpStatus.NOT_FOUND,
	                        "Claim not found"));

	        if (claim.getStatus() != ClaimStatus.APPROVED) {
	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "Profiles are available only after claim approval");
	        }

	        User finder = claim.getItem().getUser();
	        User claimant = claim.getUser();

	        if (finder == null ||
	                (!finder.getId().equals(loggedInUserId) &&
	                 !claimant.getId().equals(loggedInUserId))) {

	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "You are not authorized to view this profile");
	        }

	        User otherUser = finder.getId().equals(loggedInUserId)
	                ? claimant
	                : finder;

	        UserProfileResponse response = new UserProfileResponse();

	        response.setId(otherUser.getId());
	        response.setName(otherUser.getName());
	        response.setEmail(otherUser.getEmail());

	     // Show phone number only when the other person has approved sharing
	     if (finder.getId().equals(loggedInUserId)) {
	         response.setPhone(
	             claim.getClaimantPhoneShareStatus() == PhoneShareStatus.APPROVED
	                     ? claimant.getPhone()
	                     : null
	         );
	     } else {
	         response.setPhone(
	             claim.getFinderPhoneShareStatus() == PhoneShareStatus.APPROVED
	                     ? finder.getPhone()
	                     : null
	         );
	     }

	     response.setProfileImageUrl(otherUser.getProfileImageUrl());
	     if (finder.getId().equals(loggedInUserId)) {

	    	    response.setTargetPhoneShareStatus(
	    	            claim.getClaimantPhoneShareStatus().name());

	    	    response.setMyPhoneShareStatus(
	    	            claim.getFinderPhoneShareStatus().name());

	    	} else {

	    	    response.setTargetPhoneShareStatus(
	    	            claim.getFinderPhoneShareStatus().name());

	    	    response.setMyPhoneShareStatus(
	    	            claim.getClaimantPhoneShareStatus().name());
	    	}
	        return response;
	    }
	    
	    @Transactional
	    public void requestPhoneNumber(Long claimId, Long loggedInUserId) {

	        Claim claim = claimRepository.findById(claimId)
	                .orElseThrow(() -> new ResponseStatusException(
	                        HttpStatus.NOT_FOUND, "Claim not found"));

	        if (claim.getStatus() != ClaimStatus.APPROVED) {
	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "Phone sharing is available only after claim approval");
	        }

	        Long finderId = claim.getItem().getUser().getId();
	        Long claimantId = claim.getUser().getId();

	        if (finderId.equals(loggedInUserId)) {

	            if (claim.getClaimantPhoneShareStatus() == PhoneShareStatus.PENDING ||
	                    claim.getClaimantPhoneShareStatus() == PhoneShareStatus.APPROVED) {
	                throw new ResponseStatusException(
	                        HttpStatus.CONFLICT,
	                        "A phone-sharing request is already pending or approved");
	            }

	            claim.setClaimantPhoneShareStatus(PhoneShareStatus.PENDING);

	        } else if (claimantId.equals(loggedInUserId)) {

	            if (claim.getFinderPhoneShareStatus() == PhoneShareStatus.PENDING ||
	                    claim.getFinderPhoneShareStatus() == PhoneShareStatus.APPROVED) {
	                throw new ResponseStatusException(
	                        HttpStatus.CONFLICT,
	                        "A phone-sharing request is already pending or approved");
	            }

	            claim.setFinderPhoneShareStatus(PhoneShareStatus.PENDING);

	        } else {
	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "You are not part of this approved claim");
	        }

	        claimRepository.save(claim);
	    }
	    
	    @Transactional
	    public void respondToPhoneRequest(
	            Long claimId,
	            Long loggedInUserId,
	            boolean approved) {

	        Claim claim = claimRepository.findById(claimId)
	                .orElseThrow(() -> new ResponseStatusException(
	                        HttpStatus.NOT_FOUND, "Claim not found"));

	        if (claim.getStatus() != ClaimStatus.APPROVED) {
	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "Claim must be approved first");
	        }

	        Long finderId = claim.getItem().getUser().getId();
	        Long claimantId = claim.getUser().getId();

	        if (finderId.equals(loggedInUserId)) {

	            if (claim.getFinderPhoneShareStatus() != PhoneShareStatus.PENDING) {
	                throw new ResponseStatusException(
	                        HttpStatus.CONFLICT,
	                        "No pending phone request found");
	            }

	            claim.setFinderPhoneShareStatus(
	                    approved ? PhoneShareStatus.APPROVED : PhoneShareStatus.DECLINED);

	        } else if (claimantId.equals(loggedInUserId)) {

	            if (claim.getClaimantPhoneShareStatus() != PhoneShareStatus.PENDING) {
	                throw new ResponseStatusException(
	                        HttpStatus.CONFLICT,
	                        "No pending phone request found");
	            }

	            claim.setClaimantPhoneShareStatus(
	                    approved ? PhoneShareStatus.APPROVED : PhoneShareStatus.DECLINED);

	        } else {
	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "You are not part of this approved claim");
	        }

	        claimRepository.save(claim);
	    }
	    
	    @Transactional
	    public void revokePhoneSharing(Long claimId, Long loggedInUserId) {

	        Claim claim = claimRepository.findById(claimId)
	                .orElseThrow(() -> new ResponseStatusException(
	                        HttpStatus.NOT_FOUND, "Claim not found"));

	        Long finderId = claim.getItem().getUser().getId();
	        Long claimantId = claim.getUser().getId();

	        if (finderId.equals(loggedInUserId)) {

	            if (claim.getFinderPhoneShareStatus() != PhoneShareStatus.APPROVED) {
	                throw new ResponseStatusException(
	                        HttpStatus.CONFLICT,
	                        "Your phone number is not currently shared");
	            }

	            claim.setFinderPhoneShareStatus(PhoneShareStatus.REVOKED);

	        } else if (claimantId.equals(loggedInUserId)) {

	            if (claim.getClaimantPhoneShareStatus() != PhoneShareStatus.APPROVED) {
	                throw new ResponseStatusException(
	                        HttpStatus.CONFLICT,
	                        "Your phone number is not currently shared");
	            }

	            claim.setClaimantPhoneShareStatus(PhoneShareStatus.REVOKED);

	        } else {
	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "You are not part of this claim");
	        }

	        claimRepository.save(claim);
	    }
	    
	    public ClaimResponse submitClaim(
	            Long itemId,
	            Long userId,
	            ClaimRequest request) {
	    	Item item = itemRepository.findById(itemId)
	    	        .orElseThrow(() -> new ResponseStatusException(
	    	                HttpStatus.NOT_FOUND,
	    	                "Item not found"
	    	        ));
	    	if (item.getReportType() != ReportType.FOUND) {
	    	    throw new ResponseStatusException(
	    	            HttpStatus.BAD_REQUEST,
	    	            "Claims can only be submitted for found items"
	    	    );
	    	}
	    	if (item.getUser() == null) {
	    	    throw new ResponseStatusException(
	    	            HttpStatus.CONFLICT,
	    	            "This item does not have an owner"
	    	    );
	    	}

	    	if (item.getUser().getId().equals(userId)) {
	    	    throw new ResponseStatusException(
	    	            HttpStatus.FORBIDDEN,
	    	            "You cannot claim your own reported item"
	    	    );
	    	}
	    	boolean alreadyClaimed =
	    	        claimRepository.existsByItem_IdAndUser_IdAndStatus(
	    	                itemId,
	    	                userId,
	    	                ClaimStatus.PENDING
	    	        );

	    	if (alreadyClaimed) {
	    	    throw new ResponseStatusException(
	    	            HttpStatus.CONFLICT,
	    	            "You already have a pending claim for this item"
	    	    );
	    	}
	    	if (item.getItemStatus() != ItemStatus.ACTIVE) {
	    	    throw new ResponseStatusException(
	    	            HttpStatus.CONFLICT,
	    	            "This item is no longer available for claiming"
	    	    );
	    	}
	    	User user = userRepository.findById(userId)
	    	        .orElseThrow(() -> new ResponseStatusException(
	    	                HttpStatus.NOT_FOUND,
	    	                "User not found"
	    	        ));
	    	
	    	Claim claim = new Claim();

	    	claim.setItem(item);
	    	claim.setUser(user);

	    	claim.setLostDate(request.getLostDate());
	    	claim.setIdentifyingDetails(request.getIdentifyingDetails());
	    	claim.setAdditionalMessage(request.getAdditionalMessage());
	    	claim.setAttachmentUrl(request.getAttachmentUrl());

	    	Claim savedClaim = claimRepository.save(claim);

	    	return mapToClaimResponse(savedClaim);
	    }
	    
	    public List<ClaimResponse> getMyClaims(Long userId) {

	        List<Claim> claims = claimRepository.findByUser_Id(userId);

	        return claims.stream()
	                .map(claim -> {
	                    ClaimResponse response = new ClaimResponse();

	                    response.setId(claim.getId());
	                    response.setItemId(claim.getItem().getId());
	                    response.setItemName(claim.getItem().getItemName());
	                    response.setCategory(claim.getItem().getCategory());
	                    response.setLocation(claim.getItem().getLocation());
	                    response.setImageUrl(claim.getItem().getImageUrl());
	                    response.setItemDate(
	                    	    claim.getItem().getCreatedAt().toLocalDate()
	                    	);
	                    response.setUserId(claim.getUser().getId());
	                    response.setUserName(claim.getUser().getName());
	                    response.setLostDate(claim.getLostDate());
	                    response.setIdentifyingDetails(claim.getIdentifyingDetails());
	                    response.setAdditionalMessage(claim.getAdditionalMessage());
	                    response.setAttachmentUrl(claim.getAttachmentUrl());
	                    response.setStatus(claim.getStatus());
	                    response.setCreatedAt(claim.getCreatedAt());

	                    return response;
	                })
	                .toList();
	    }
	    
	    public List<ClaimResponse> getClaimsForItem(
	            Long itemId,
	            Long userId) {

	        Item item = itemRepository.findById(itemId)
	                .orElseThrow(() -> new ResponseStatusException(
	                        HttpStatus.NOT_FOUND,
	                        "Item not found"
	                ));

	        if (item.getUser() == null ||
	                !item.getUser().getId().equals(userId)) {

	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "Only the item owner can view its claims"
	            );
	        }

	        List<Claim> claims = claimRepository.findByItem_Id(itemId);

	        return claims.stream()
	                .map(claim -> {
	                    ClaimResponse response = new ClaimResponse();

	                    response.setId(claim.getId());
	                    response.setItemId(claim.getItem().getId());
	                    response.setItemName(claim.getItem().getItemName());
	                    response.setCategory(claim.getItem().getCategory());
	                    response.setLocation(claim.getItem().getLocation());
	                    response.setImageUrl(claim.getItem().getImageUrl());
	                    response.setItemDate(
	                    	    claim.getItem().getCreatedAt().toLocalDate()
	                    	);
	                    response.setUserId(claim.getUser().getId());
	                    response.setUserName(claim.getUser().getName());
	                    response.setLostDate(claim.getLostDate());
	                    response.setIdentifyingDetails(claim.getIdentifyingDetails());
	                    response.setAdditionalMessage(claim.getAdditionalMessage());
	                    response.setAttachmentUrl(claim.getAttachmentUrl());
	                    response.setStatus(claim.getStatus());
	                    response.setCreatedAt(claim.getCreatedAt());

	                    return response;
	                })
	                .toList();
	    }
	    
	    
	    @Transactional
	    public ClaimResponse decideClaim(
	            Long claimId, Long userId, ClaimStatus decision) {
	    	Claim claim = claimRepository.findById(claimId)
	    	        .orElseThrow(() -> new ResponseStatusException(
	    	                HttpStatus.NOT_FOUND, "Claim not found"));
	    	Item item = claim.getItem();

	    	if (item.getUser() == null ||
	    	        !item.getUser().getId().equals(userId)) {

	    	    throw new ResponseStatusException(
	    	            HttpStatus.FORBIDDEN,
	    	            "Only the item owner can decide claims");
	    	}
	    	if (claim.getStatus() != ClaimStatus.PENDING) {

	    	    throw new ResponseStatusException(
	    	            HttpStatus.CONFLICT,
	    	            "This claim has already been decided");
	    	}
	    	if (decision != ClaimStatus.APPROVED &&
	    	        decision != ClaimStatus.REJECTED) {

	    	    throw new ResponseStatusException(
	    	            HttpStatus.BAD_REQUEST,
	    	            "Invalid claim decision");
	    	}
	    	if (decision == ClaimStatus.APPROVED) {

	    	    claim.setStatus(ClaimStatus.APPROVED);

	    	    item.setItemStatus(ItemStatus.CLAIMED);

	    	    List<Claim> otherClaims =
	    	            claimRepository.findByItem_IdAndStatus(
	    	                    item.getId(), ClaimStatus.PENDING);

	    	    for (Claim otherClaim : otherClaims) {

	    	        if (!otherClaim.getId().equals(claim.getId())) {
	    	            otherClaim.setStatus(ClaimStatus.REJECTED);
	    	        }
	    	    }
	    	}else {
	    	    claim.setStatus(ClaimStatus.REJECTED);
	    	}
	    	return mapToClaimResponse(claim);
	    }
	    @Transactional
	    public ClaimResponse withdrawClaim(Long claimId, Long userId) {

	        Claim claim = claimRepository.findById(claimId)
	                .orElseThrow(() -> new ResponseStatusException(
	                        HttpStatus.NOT_FOUND, "Claim not found"));

	        if (claim.getUser() == null ||
	                !claim.getUser().getId().equals(userId)) {

	            throw new ResponseStatusException(
	                    HttpStatus.FORBIDDEN,
	                    "You can only withdraw your own claims");
	        }

	        if (claim.getStatus() != ClaimStatus.PENDING) {
	            throw new ResponseStatusException(
	                    HttpStatus.CONFLICT,
	                    "Only pending claims can be withdrawn");
	        }

	        claim.setStatus(ClaimStatus.WITHDRAWN);

	        return mapToClaimResponse(claim);
	    }
	    private ClaimResponse mapToClaimResponse(Claim claim) {

	        ClaimResponse response = new ClaimResponse();

	        response.setId(claim.getId());
	        response.setItemId(claim.getItem().getId());
	        response.setItemName(claim.getItem().getItemName());
	        response.setCategory(claim.getItem().getCategory());
	        response.setLocation(claim.getItem().getLocation());
	        response.setImageUrl(claim.getItem().getImageUrl());
	        response.setItemDate(claim.getItem().getCreatedAt().toLocalDate());
	        response.setUserId(claim.getUser().getId());
	        response.setUserName(claim.getUser().getName());
	        response.setLostDate(claim.getLostDate());
	        response.setIdentifyingDetails(claim.getIdentifyingDetails());
	        response.setAdditionalMessage(claim.getAdditionalMessage());
	        response.setAttachmentUrl(claim.getAttachmentUrl());
	        response.setStatus(claim.getStatus());
	        response.setCreatedAt(claim.getCreatedAt());

	        return response;
	    }
}
