
package com.college.grievance.dto;

public class UpdateComplaintStatusRequest {

    private String status;
    private String remarks;

    public UpdateComplaintStatusRequest() {
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }
}
