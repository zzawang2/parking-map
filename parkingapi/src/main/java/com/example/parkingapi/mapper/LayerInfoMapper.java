package com.example.parkingapi.mapper;

import com.example.parkingapi.entity.LayerInfo;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface LayerInfoMapper {
  List<LayerInfo> getLayerInfoList();
}
