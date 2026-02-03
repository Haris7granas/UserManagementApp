package com.ED.demo.controller;

import com.ED.demo.entity.User;
import com.ED.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*") // Επιτρέπει την επικοινωνία με το Front-end χωρίς μπλοκαρίσματα
public class UserController {

    @Autowired
    private UserRepository userRepository;

    /**
     * POST: Αποθήκευση ενός νέου χρήστη στη MySQL.
     * Το URL για την JavaScript θα είναι: /api/users/save
     */
    @PostMapping("/save")
    public User saveUser(@RequestBody User user) {
        // Η save() της JpaRepository κάνει όλη τη δουλειά στη βάση
        return userRepository.save(user);
    }

    /**
     * GET: Επιστρέφει όλους τους χρήστες από τη MySQL σε μορφή JSON.
     * Το URL θα είναι: /api/users/all
     */
    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        try {
            userRepository.deleteById(id);
            return ResponseEntity.ok("User deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error deleting user");
        }
    }

    /**
     * GET: Επιστρέφει έναν συγκεκριμένο χρήστη βάσει ID.
     * Το URL για την JavaScript θα είναι: /api/users/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .map(user -> ResponseEntity.ok(user))
                .orElse(ResponseEntity.notFound().build());
    }
}