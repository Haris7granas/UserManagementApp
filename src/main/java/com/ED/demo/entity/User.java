package com.ED.demo.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Το όνομα δεν μπορεί να είναι κενό")
    @Size(min = 4, max = 50, message = "Το όνομα πρέπει να είναι από 2 έως 50 χαρακτήρες")
    private String firstName;

    @NotBlank(message = "Το επώνυμο δεν μπορεί να είναι κενό")
    @Size(min = 4, max = 50, message = "Το επώνυμο πρέπει να είναι από 2 έως 50 χαρακτήρες")
    private String lastName;

    @NotBlank(message = "Πρέπει να επιλέξετε φύλο")
    private String gender;

    @NotBlank(message = "Η ημερομηνία γέννησης είναι υποχρεωτική")
    private String birthdate;


    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "home_address_id", referencedColumnName = "id")
    private HomeAddress homeAddress;


    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "work_address_id", referencedColumnName = "id")
    private WorkAddress workAddress;

    public User() {}


    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public String getBirthdate() { return birthdate; }
    public void setBirthdate(String birthdate) { this.birthdate = birthdate; }

    public HomeAddress getHomeAddress() { return homeAddress; }
    public void setHomeAddress(HomeAddress homeAddress) { this.homeAddress = homeAddress; }
    public WorkAddress getWorkAddress() { return workAddress; }
    public void setWorkAddress(WorkAddress workAddress) { this.workAddress = workAddress; }
}