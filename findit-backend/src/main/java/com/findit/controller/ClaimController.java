package com.findit.controller;
import com.findit.dto.UserProfileResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.findit.dto.ClaimRequest;
import com.findit.dto.ClaimResponse;
import com.findit.entity.ClaimStatus;
import com.findit.service.ClaimService;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
@RestController
public class ClaimController {

    private final ClaimService claimService;

    public ClaimController(ClaimService claimService) {
        this.claimService = claimService;
    }

    @PostMapping("/api/items/{itemId}/claims")
    public ResponseEntity<ClaimResponse> submitClaim(
            @PathVariable Long itemId,
            @Valid @RequestBody ClaimRequest request,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        ClaimResponse response =
                claimService.submitClaim(itemId, userId, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    @GetMapping("/api/claims/my-claims")
    public ResponseEntity<List<ClaimResponse>> getMyClaims(
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        List<ClaimResponse> claims = claimService.getMyClaims(userId);

        return ResponseEntity.ok(claims);
    }
    
    @GetMapping("/api/items/{itemId}/claims")
    public ResponseEntity<List<ClaimResponse>> getClaimsForItem(
            @PathVariable Long itemId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        List<ClaimResponse> claims =
                claimService.getClaimsForItem(itemId, userId);

        return ResponseEntity.ok(claims);
    }
    @PatchMapping("/api/claims/{claimId}/approve")
    public ResponseEntity<ClaimResponse> approveClaim(
            @PathVariable Long claimId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        ClaimResponse response = claimService.decideClaim(
                claimId, userId, ClaimStatus.APPROVED);

        return ResponseEntity.ok(response);
    }
    
    @PatchMapping("/api/claims/{claimId}/reject")
    public ResponseEntity<ClaimResponse> rejectClaim(
            @PathVariable Long claimId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        ClaimResponse response = claimService.decideClaim(
                claimId, userId, ClaimStatus.REJECTED);

        return ResponseEntity.ok(response);
    }
    @PatchMapping("/api/claims/{claimId}/withdraw")
    public ResponseEntity<ClaimResponse> withdrawClaim(
            @PathVariable Long claimId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        ClaimResponse response =
                claimService.withdrawClaim(claimId, userId);

        return ResponseEntity.ok(response);
    }
    @GetMapping("/api/claims/{claimId}/connected-profile")
    public ResponseEntity<UserProfileResponse> getConnectedProfile(
            @PathVariable Long claimId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        UserProfileResponse profile =
                claimService.getConnectedProfile(claimId, userId);

        return ResponseEntity.ok(profile);
    }
    @PostMapping("/api/claims/{claimId}/phone-request")
    public ResponseEntity<Void> requestPhoneNumber(
            @PathVariable Long claimId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        claimService.requestPhoneNumber(claimId, userId);

        return ResponseEntity.noContent().build();
    }
    @PatchMapping("/api/claims/{claimId}/phone-request/approve")
    public ResponseEntity<Void> approvePhoneRequest(
            @PathVariable Long claimId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        claimService.respondToPhoneRequest(claimId, userId, true);

        return ResponseEntity.noContent().build();
    }
    @PatchMapping("/api/claims/{claimId}/phone-request/decline")
    public ResponseEntity<Void> declinePhoneRequest(
            @PathVariable Long claimId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        claimService.respondToPhoneRequest(claimId, userId, false);

        return ResponseEntity.noContent().build();
    }
    @PatchMapping("/api/claims/{claimId}/phone-sharing/revoke")
    public ResponseEntity<Void> revokePhoneSharing(
            @PathVariable Long claimId,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        claimService.revokePhoneSharing(claimId, userId);

        return ResponseEntity.noContent().build();
    }
}