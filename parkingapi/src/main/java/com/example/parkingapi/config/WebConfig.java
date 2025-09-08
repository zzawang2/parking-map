package com.example.parkingapi.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

//스프링 설정 클래스
//@Configuration은 스프링 서버 전역적 CORS 설정
@Configuration
public class WebConfig {

  //WebMvcConfigurer 객체를 Spring이 Bean으로 관리하도록 함
  //Spring 내부 설정에 이 CORS 정책이 반영되게 됨
  @Bean
  public WebMvcConfigurer corsConfigurer() {
    return new WebMvcConfigurer() {

      @Override
      public void addCorsMappings(CorsRegistry registry) {
        //어떤 URL 경로에 대해 CORS를 허용할지 설정
        registry.addMapping("/api/**")
          //어떤 오리진(출처)에서의 요청을 허용할지 지정
          .allowedOrigins("http://localhost:5174")
          //이 오리진에서 허용할 HTTP 메서드 지정
          .allowedMethods("GET", "POST", "PUT", "DELETE")
          //어떤 요청 헤더를 허용할지 지정
          //* 이면 모든 요청 헤더 허용
          .allowedHeaders("*")
          //쿠키, 세션, 인증 토큰 등을 포함할 수 있는 요청을 허용할지 여부
          .allowCredentials(false); // 필요한 경우에만 true
          //true 설정하면 Access-Control-Allow-Credentials: true 필요

      }
    };
  }
}