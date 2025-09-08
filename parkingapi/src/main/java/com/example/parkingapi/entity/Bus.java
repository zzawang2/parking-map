package com.example.parkingapi.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "bus")
public class Bus {

    @Id
    private Long id;

    private String geom;
    private String mgrnu;
    private String _차선종류;
    private String _자치구;
    private String _관할사업;
    private String _x좌표;
    private String _y좌표;
    private String _설치일;
    private String _교체일;

}
