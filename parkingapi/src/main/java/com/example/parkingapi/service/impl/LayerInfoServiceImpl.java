package com.example.parkingapi.service.impl;

import com.example.parkingapi.entity.LayerInfo;
import com.example.parkingapi.mapper.LayerInfoMapper;
import com.example.parkingapi.service.LayerInfoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LayerInfoServiceImpl implements LayerInfoService {

  private final LayerInfoMapper layerInfoMapper;

  @Override
  public List<LayerInfo> getLayerInfoList() {
    List<LayerInfo> layerinfoList = layerInfoMapper.getLayerInfoList();
    System.out.println(layerinfoList);
    return layerinfoList;
  }
}
