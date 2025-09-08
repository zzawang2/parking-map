package com.example.parkingapi.mapper;

import com.example.parkingapi.entity.Parking;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ParkingMapper {
  List<Parking> getParkingList();
}
