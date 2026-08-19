package com.rms.restaurant.service;

import com.rms.restaurant.entity.RestaurantTable;
import com.rms.restaurant.repository.TableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TableService {

    @Autowired
    private TableRepository tableRepository;

    public List<RestaurantTable> getAllTables() {

        return tableRepository.findAll();
    }

    public Optional<RestaurantTable> getTableById(Long id) {

        return tableRepository.findById(id);
    }

    public RestaurantTable saveTable(RestaurantTable table) {

        return tableRepository.save(table);
    }

    public void deleteTable(Long id) {

        tableRepository.deleteById(id);
    }
}