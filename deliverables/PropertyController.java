package com.secondhome.controller;

import com.secondhome.model.Property;
import com.secondhome.service.PropertyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/properties")
@Tag(name = "Properties API", description = "Endpoints for listing, filtering, and booking properties, PGs, and hostels.")
@CrossOrigin(origins = "*", maxAge = 3600)
public class PropertyController {

    private final PropertyService propertyService;

    @Autowired
    public PropertyController(PropertyService propertyService) {
        this.propertyService = propertyService;
    }

    @GetMapping
    @Operation(summary = "Get all properties", description = "Retrieve a list of all active property listings with option to filter by city, type, and budget.")
    public ResponseEntity<List<Property>> getAllProperties(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) String genderPreference) {
        
        List<Property> properties = propertyService.getFilteredProperties(city, type, maxPrice, genderPreference);
        return ResponseEntity.ok(properties);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get property by ID", description = "Retrieve exhaustive details, photos, 360 viewer assets, and owner contacts.")
    @ApiResponse(responseCode = "200", description = "Property found")
    @ApiResponse(responseCode = "404", description = "Property not found")
    public ResponseEntity<Property> getPropertyById(@PathVariable String id) {
        return propertyService.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @PostMapping
    @PreAuthorize("hasRole('OWNER') or hasRole('ADMIN')")
    @Operation(summary = "Create property listing", description = "Create a premium new listing. Only available to verified owners and platform administrators.")
    @ApiResponse(responseCode = "201", description = "Property listed successfully")
    public ResponseEntity<Property> createProperty(@Valid @RequestBody Property property) {
        Property savedProperty = propertyService.save(property);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedProperty);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('OWNER') or hasRole('ADMIN')")
    @Operation(summary = "Update property listing", description = "Update price, description, images, or availability of an existing property.")
    public ResponseEntity<Property> updateProperty(@PathVariable String id, @Valid @RequestBody Property propertyDetails) {
        try {
            Property updatedProperty = propertyService.update(id, propertyDetails);
            return ResponseEntity.ok(updatedProperty);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('OWNER') or hasRole('ADMIN')")
    @Operation(summary = "Delete property listing", description = "Deactivate and remove a property listing from public searches.")
    public ResponseEntity<Void> deleteProperty(@PathVariable String id) {
        boolean deleted = propertyService.deleteById(id);
        if (deleted) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }
}
