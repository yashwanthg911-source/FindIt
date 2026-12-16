
package com.findit.controller;

import com.findit.service.ImageUploadService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/images")
public class ImageUploadController {

    private final ImageUploadService imageUploadService;

    public ImageUploadController(ImageUploadService imageUploadService) {
        this.imageUploadService = imageUploadService;
    }

    @PostMapping("/upload")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> uploadImage(
            @RequestParam("file") MultipartFile file) throws IOException {

        String imageUrl = imageUploadService.uploadImage(file);

        return ResponseEntity.ok(Map.of("imageUrl", imageUrl));
    }

@PostMapping("/upload-claim-attachment")
@PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
public ResponseEntity<Map<String, String>> uploadClaimAttachment(
        @RequestParam("file") MultipartFile file) throws IOException {

    String attachmentUrl = imageUploadService.uploadClaimAttachment(file);

    return ResponseEntity.ok(Map.of("attachmentUrl", attachmentUrl));
}

}
