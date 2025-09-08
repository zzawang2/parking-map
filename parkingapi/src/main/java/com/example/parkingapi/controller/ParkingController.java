package com.example.parkingapi.controller;

import com.example.parkingapi.service.ParkingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

//REST API 제공
@RestController

//의존성 주입 (생성자, setter, 필드)
//방법1 - 스프링이 필드 주입, final 못 씀, 비교적 가독성 낮음
//@Autowired
//private JdbcTemplate jdbcTemplate;

//방법2 - 생성자 주입, final 의존성 고정 가능, 깔끔함
//@RequiredArgsConstructor

//백엔드에서 프론트 요청을 허용하는 설정
//CORS 설정
//방법1 - CrossOrigin 어노테이션 이용 : 특정 컨트롤러 혹은 특정 API에만 가능
//@CrossOrigin(origins = "*")

//방법2 - Configuration 어노테이션 : 스프링 서버 전역적으로 설정, 전역설정이 필요한 경우 @Configuration 클래스 필요

// 클래스 안의 모든 url 앞 경로 ex)/api/parking
@RequestMapping("/api")
@RequiredArgsConstructor
public class ParkingController {
//  private final JdbcTemplate jdbcTemplate;

  private final ParkingService parkingService;

  //클라이언트가 요청을 보내면 실행되는 메서드
  //응답으로 문자열 형태의 json 반환
  @GetMapping("/parking")
  public ResponseEntity<String> getParkingGeoJson() {
    return ResponseEntity.ok(parkingService.getParkingGeoJson());
  }

  //postgresql에서 geojson 형식으로 주차장 데이터를 가져옴
//    String sql = "SELECT jsonb_build_object(" +
//            "'type', 'FeatureCollection'," +
//            "'features', jsonb_agg(ST_AsGeoJSON(t.*)::jsonb)) " +
//            "FROM parking t " +
//            "WHERE t.geom IS NOT NULL;";
//    String geoJson = jdbcTemplate.queryForObject(sql, String.class);
//    return ResponseEntity.ok().body(geoJson);
}
