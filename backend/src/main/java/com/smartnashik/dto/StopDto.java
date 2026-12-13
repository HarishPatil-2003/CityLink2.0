package com.smartnashik.dto;

public record StopDto(
    Long id,
    String code,
    String name,
    String area,
    Double latitude,
    Double longitude,
    boolean majorHub
) {}
