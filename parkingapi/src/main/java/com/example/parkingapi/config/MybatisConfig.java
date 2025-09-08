package com.example.parkingapi.config;

import lombok.NonNull;
import org.apache.ibatis.session.ExecutorType;
import org.apache.ibatis.session.SqlSessionFactory;
import org.apache.ibatis.type.*;
import org.mybatis.spring.SqlSessionFactoryBean;
import org.mybatis.spring.SqlSessionTemplate;
import org.mybatis.spring.boot.autoconfigure.MybatisAutoConfiguration;
import org.mybatis.spring.boot.autoconfigure.SpringBootVFS;
import org.springframework.boot.autoconfigure.AutoConfigureAfter;
import org.springframework.boot.autoconfigure.AutoConfigureBefore;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.transaction.PlatformTransactionManager;

import javax.sql.DataSource;
import java.io.IOException;

@Configuration(proxyBeanMethods = false)
@AutoConfigureAfter(DataSourceAutoConfiguration.class)
@AutoConfigureBefore(MybatisAutoConfiguration.class)
public class MybatisConfig {
  @Bean(name = "transactionManager")
  public PlatformTransactionManager transactionManager(@NonNull DataSource dataSource) {
    return new DataSourceTransactionManager(dataSource);
  }

  @Bean(name = "sqlSessionFactory")
  public SqlSessionFactoryBean sqlSessionFactory(@NonNull DataSource dataSource) throws IOException {
    SqlSessionFactoryBean factoryBean = new SqlSessionFactoryBean();
    factoryBean.setDataSource(dataSource);
    factoryBean.setVfs(SpringBootVFS.class);

    org.apache.ibatis.session.Configuration configuration =
      new org.apache.ibatis.session.Configuration();
    configuration.setCacheEnabled(true);
    configuration.setLazyLoadingEnabled(false);
    configuration.setUseColumnLabel(true);
    configuration.setUseGeneratedKeys(false);
    configuration.setDefaultExecutorType(ExecutorType.REUSE);
    configuration.setMapUnderscoreToCamelCase(true);
    configuration.setJdbcTypeForNull(JdbcType.NULL);

    factoryBean.setConfiguration(configuration);

    factoryBean.setMapperLocations(
      new PathMatchingResourcePatternResolver().getResources("classpath*:mapper/**/*.xml")
    );
    factoryBean.setTypeAliasesPackage("**.entity");
    factoryBean.setTypeHandlers(
      new DateOnlyTypeHandler(),
      new BooleanTypeHandler(),
      new InstantTypeHandler(),
      new LocalDateTypeHandler(),
      new LocalDateTimeTypeHandler(),
      new ZonedDateTimeTypeHandler(),
      new OffsetDateTimeTypeHandler()
    );

    return factoryBean;
  }

  @Bean
  public SqlSessionTemplate sqlSessionTemplate(@NonNull SqlSessionFactory sqlSessionFactory) {
    return new SqlSessionTemplate(sqlSessionFactory);
  }
}
