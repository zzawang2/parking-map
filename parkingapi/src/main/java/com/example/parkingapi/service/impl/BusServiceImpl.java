package com.example.parkingapi.service.impl;

import com.example.parkingapi.entity.Bus;
import com.example.parkingapi.mapper.BusMapper;
import com.example.parkingapi.service.BusService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BusServiceImpl implements BusService {

  private final BusMapper busMapper;

  @Override
  public List<Bus> getBusList() {
    List<Bus> busList = busMapper.getBusList();
    return busList;
  }
}
