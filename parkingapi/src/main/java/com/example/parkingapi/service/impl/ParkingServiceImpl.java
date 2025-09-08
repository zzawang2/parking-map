package com.example.parkingapi.service.impl;

import com.example.parkingapi.GeoJsonConverter;
import com.example.parkingapi.entity.Parking;
import com.example.parkingapi.mapper.ParkingMapper;
import com.example.parkingapi.service.ParkingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

//구현 클래스
@Service
@RequiredArgsConstructor
public class ParkingServiceImpl implements ParkingService {

  private final GeoJsonConverter geoJsonConverter;
  private final ParkingMapper parkingMapper;

  public String getParkingGeoJson() {

    List<Parking> parkingList = parkingMapper.getParkingList();
    System.out.println(parkingList);

//    return geoJsonConverter.convertToGeoJson(parkings);
    return "";
  }
}
