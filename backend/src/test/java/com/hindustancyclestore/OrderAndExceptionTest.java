package com.hindustancyclestore;

import com.hindustancyclestore.config.OpenApiConfig;
import com.hindustancyclestore.exception.BadRequestException;
import com.hindustancyclestore.exception.ErrorResponse;
import com.hindustancyclestore.exception.GlobalExceptionHandler;
import com.hindustancyclestore.exception.ResourceNotFoundException;
import com.hindustancyclestore.model.Order;
import io.swagger.v3.oas.models.OpenAPI;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

public class OrderAndExceptionTest {

    private GlobalExceptionHandler exceptionHandler;
    private MockHttpServletRequest mockRequest;

    @BeforeEach
    void setUp() {
        exceptionHandler = new GlobalExceptionHandler();
        mockRequest = new MockHttpServletRequest();
        mockRequest.setRequestURI("/api/orders/track/HCS-TEST-999");
    }

    @Test
    @DisplayName("Verify ResourceNotFoundException maps to 404 status and ErrorResponse")
    void testResourceNotFoundHandling() {
        ResourceNotFoundException ex = new ResourceNotFoundException("Order not found with reference: HCS-TEST-999");
        ResponseEntity<ErrorResponse> response = exceptionHandler.handleResourceNotFound(ex, mockRequest);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(404, response.getBody().getStatus());
        assertEquals("Not Found", response.getBody().getError());
        assertEquals("Order not found with reference: HCS-TEST-999", response.getBody().getMessage());
        assertEquals("/api/orders/track/HCS-TEST-999", response.getBody().getPath());
        assertNotNull(response.getBody().getTimestamp());
    }

    @Test
    @DisplayName("Verify BadRequestException maps to 400 status and ErrorResponse")
    void testBadRequestHandling() {
        BadRequestException ex = new BadRequestException("Invalid status provided");
        ResponseEntity<ErrorResponse> response = exceptionHandler.handleBadRequest(ex, mockRequest);

        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(400, response.getBody().getStatus());
        assertEquals("Invalid status provided", response.getBody().getMessage());
    }

    @Test
    @DisplayName("Verify ErrorResponse Builder works with validation errors map")
    void testErrorResponseBuilder() {
        Map<String, String> errors = Map.of("email", "Email must be valid", "password", "Password cannot be blank");
        ErrorResponse errorResponse = ErrorResponse.builder()
                .status(400)
                .error("Validation Failed")
                .message("Fields invalid")
                .path("/api/auth/register")
                .timestamp(LocalDateTime.now())
                .validationErrors(errors)
                .build();

        assertEquals(400, errorResponse.getStatus());
        assertEquals(2, errorResponse.getValidationErrors().size());
        assertEquals("Email must be valid", errorResponse.getValidationErrors().get("email"));
    }

    @Test
    @DisplayName("Verify Order entity tracking and delivery attributes")
    void testOrderEntityModel() {
        Order order = new Order();
        order.setId(101L);
        order.setStatus("PROCESSING");
        order.setTrackingNumber("HCS-TRK-778899");
        order.setCarrier("Delhivery Express");
        order.setTotalAmount(new BigDecimal("14999.00"));
        order.setShippingAddress("Kushinagar, Uttar Pradesh");
        LocalDateTime now = LocalDateTime.now();
        order.setOrderDate(now);
        order.setEstimatedDeliveryDate(now.plusDays(3));

        assertEquals(101L, order.getId());
        assertEquals("PROCESSING", order.getStatus());
        assertEquals("HCS-TRK-778899", order.getTrackingNumber());
        assertEquals("Delhivery Express", order.getCarrier());
        assertEquals(new BigDecimal("14999.00"), order.getTotalAmount());
        assertNotNull(order.getItems());
        assertTrue(order.getItems().isEmpty());
    }

    @Test
    @DisplayName("Verify OpenAPI/Swagger configuration bean initializes correctly")
    void testOpenApiConfiguration() {
        OpenApiConfig config = new OpenApiConfig();
        OpenAPI openAPI = config.customOpenAPI();

        assertNotNull(openAPI);
        assertNotNull(openAPI.getInfo());
        assertEquals("Hindustan Cycle Store API", openAPI.getInfo().getTitle());
        assertEquals("1.0.0", openAPI.getInfo().getVersion());
        assertNotNull(openAPI.getComponents());
        assertTrue(openAPI.getComponents().getSecuritySchemes().containsKey("BearerAuth"));
    }
}
