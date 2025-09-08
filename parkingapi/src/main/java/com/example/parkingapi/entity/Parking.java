package com.example.parkingapi.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.locationtech.jts.geom.Point;

@Entity
@Table(name = "parking")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Parking {

  @Id
  private String id;

  private String name;

  @Column(columnDefinition = "geometry(Point, 4326)")
  private Point geom;
}
