package com.example.parkingapi.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "bump")
public class Bump {

    @Id
    private Long id;

    private String geom;
    private String stat_cde;
    private String mgrnu;
    private String eve_cde;
    private String a067_knd_c;
    private String od_pe_cde;
    private String gu_cde;
    private String nw_pe_cde;
    private String flag;
    private String view_cde;
    private String rod_gbn_cd;
    private String tfc_bss_cd;
    private String sixid;
    private String esb_ymd;
    private String cae_ymd;
    private String hisid;
    private String ctk_mgrnu;
    private String hump_mgrnu;
    private String frm_cde;
    private String mng_agen;

}
