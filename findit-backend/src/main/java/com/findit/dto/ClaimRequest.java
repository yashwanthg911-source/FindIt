
package com.findit.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class ClaimRequest {

    @NotNull(message = "Lost date is required")
    private LocalDate lostDate;

    @NotBlank(message = "Identifying details are required")
    @Size(max = 500, message = "Identifying details cannot exceed 500 characters")
    private String identifyingDetails;

    @Size(max = 500, message = "Additional message cannot exceed 500 characters")
    private String additionalMessage;

    @Size(max = 1000, message = "Attachment URL cannot exceed 1000 characters")
    private String attachmentUrl;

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
}
