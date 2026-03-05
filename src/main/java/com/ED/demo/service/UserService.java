package com.ED.demo.service;

import com.ED.demo.entity.User;
import com.ED.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service // Λέει στη Spring ότι αυτό είναι το "μυαλό" της εφαρμογής
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User saveUser(User user) {
        // Εδώ στο μέλλον μπορούμε να βάλουμε ελέγχους (π.χ. αν το email υπάρχει ήδη)
        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }
}