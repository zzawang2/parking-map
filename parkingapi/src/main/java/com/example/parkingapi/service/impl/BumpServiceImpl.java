package com.example.parkingapi.service.impl;

import com.example.parkingapi.entity.Bump;
import com.example.parkingapi.mapper.BumpMapper;
import com.example.parkingapi.service.BumpService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BumpServiceImpl implements BumpService {

  private final BumpMapper bumpMapper;

  @Override
  public List<Bump> getBumpList() {
    List<Bump> bumpList = bumpMapper.getBumpList();
    return bumpList;
  }
}
