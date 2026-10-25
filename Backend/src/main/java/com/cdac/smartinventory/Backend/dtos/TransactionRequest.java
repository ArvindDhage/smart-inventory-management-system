package com.cdac.smartinventory.Backend.dtos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class TransactionRequest {

    @NotBlank(message = "Product id  is required")
    private Long productId ;

    @NotBlank(message = "quantity is required")
    private Integer quantity;



    private Long supplierId;

    private String email;

    private  String description;

    private String note;

}
