
package com.findit.controller;

import java.io.IOException;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;

import com.findit.dto.LoginResponse;
import com.findit.dto.PasswordResetRequest;
import com.findit.dto.ResetPasswordRequest;
import com.findit.dto.UserLoginRequest;
import com.findit.dto.UserProfileResponse;
import com.findit.dto.UserProfileUpdateRequest;
import com.findit.dto.UserRegistrationRequest;
import com.findit.dto.UserResponse;
import com.findit.entity.User;
import com.findit.service.ImageUploadService;
import com.findit.service.UserService;

@RestController
public class UserController {

    private final UserService userService;
    private final ImageUploadService imageUploadService;

    public UserController(
            UserService userService,
            ImageUploadService imageUploadService) {

        this.userService = userService;
        this.imageUploadService = imageUploadService;
    }

    @GetMapping("/api/users/me")
    public ResponseEntity<UserProfileResponse> getMyProfile(
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        return ResponseEntity.ok(
                userService.getMyProfile(userId)
        );
    }

    @PutMapping("/api/users/me")
    public ResponseEntity<UserProfileResponse> updateMyProfile(
            @Valid @RequestBody UserProfileUpdateRequest request,
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        return ResponseEntity.ok(
                userService.updateMyProfile(userId, request)
        );
    }

    @PostMapping("/api/users/me/profile-image")
    public ResponseEntity<UserProfileResponse> uploadProfileImage(
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal Jwt jwt) throws IOException {

        if (file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a profile picture"
            );
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Profile picture must be smaller than 5 MB"
            );
        }

        String contentType = file.getContentType();

        if (contentType == null ||
                !contentType.startsWith("image/")) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only image files are allowed"
            );
        }

        Long userId = Long.valueOf(jwt.getSubject());

        String imageUrl = imageUploadService.uploadProfileImage(file);

        return ResponseEntity.ok(
                userService.updateProfileImage(userId, imageUrl)
        );
    }

    @DeleteMapping("/api/users/me/profile-image")
    public ResponseEntity<UserProfileResponse> removeProfileImage(
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        return ResponseEntity.ok(
                userService.updateProfileImage(userId, null)
        );
    }

    @PostMapping("/api/users/register")
    public LoginResponse registerUser(
            @Valid @RequestBody UserRegistrationRequest request) {

        if (userService.emailExists(request.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email is already registered"
            );
        }

        return userService.registerUser(request);
    }

    @PostMapping("/api/users/login")
    public LoginResponse loginUser(
            @RequestBody UserLoginRequest request) {

        return userService.loginUser(request);
    }

    // Forgot Password API

    @PostMapping("/api/users/forgot-password")
    public ResponseEntity<String> forgotPassword(
            @Valid @RequestBody PasswordResetRequest request) {

        userService.requestPasswordReset(request.getEmail());

        return ResponseEntity.ok(
                "If an account exists with this email, password reset instructions will be sent."
        );
    }

    // Reset Password API

    @PostMapping("/api/users/reset-password")
    public ResponseEntity<String> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request) {

        userService.resetPassword(
                request.getToken(),
                request.getNewPassword()
        );

        return ResponseEntity.ok(
                "Password has been reset successfully."
        );
    }

    @GetMapping("/api/admin/users")
    public ResponseEntity<List<UserResponse>> getAllUsers() {

        List<User> users = userService.getAllUsers();

        List<UserResponse> responses = users.stream()
                .map(user -> {
                    UserResponse response = new UserResponse();
                    response.setId(user.getId());
                    response.setName(user.getName());
                    response.setEmail(user.getEmail());
                    response.setRole(user.getRole());
                    return response;
                })
                .toList();

        return ResponseEntity.ok(responses);
    }
}
