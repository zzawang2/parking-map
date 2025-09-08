package com.example.parkingapi.mapper;

import com.example.parkingapi.entity.Bump;
import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface BumpMapper {
    List<Bump> getBumpList();
}


