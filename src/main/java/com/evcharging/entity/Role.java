package com.evcharging.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "roles")
public class Role {
    @Id
    @Column(length = 30)
    private String name;

    protected Role() {}

    public Role(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
