package com.example.parkingapi.controller;

import com.example.parkingapi.entity.LayerInfo;
import com.example.parkingapi.service.LayerInfoService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
//@CrossOrigin(origins = "*")
public class LayerInfoController {

  private final LayerInfoService layerInfoService;

  @GetMapping("/layers")
  public List<LayerInfo> getAllLayers() {
    return layerInfoService.getLayerInfoList();
  }
}

