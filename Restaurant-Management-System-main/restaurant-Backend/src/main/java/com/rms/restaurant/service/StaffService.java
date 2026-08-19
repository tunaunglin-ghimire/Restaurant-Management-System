package com.rms.restaurant.service;

import org.springframework.stereotype.Service;
import com.rms.restaurant.entity.Staff;
import com.rms.restaurant.repository.StaffRepository;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.Optional;

@Service
public class StaffService {
    private final StaffRepository staffRepository;

    @Autowired
    public StaffService(StaffRepository staffRepository){
        this.staffRepository = staffRepository;
    }

    public List<Staff> getAllStaff(){
        return staffRepository.findAll();
    }

    public Optional<Staff> getStaffById(Long StaffId){
        return staffRepository.findById(StaffId);
    }

    public Staff saveStaff(Staff staff){
        return staffRepository.save(staff);
    }

    public void deleteStaff(Long staffId){
        staffRepository.deleteById(staffId);
    }



}
