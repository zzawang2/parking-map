package com.example.parkingapi.service;

import com.example.parkingapi.entity.Bump;
import com.example.parkingapi.entity.Bus;

import java.util.List;

public interface BumpService {
  List<Bump> getBumpList();
}
