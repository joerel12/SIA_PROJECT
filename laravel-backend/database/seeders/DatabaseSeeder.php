<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\EvacuationCenter;
use App\Models\Alert;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create the Admin/User Account
        User::create([
            'name' => 'Juan Dela Cruz',
            'email' => 'juan@gmail.com',
            'password' => Hash::make('password123'), // This encrypts the password
            'role' => 'citizen'
        ]);

        // 2. Create Evacuation Centers
        EvacuationCenter::create([
            'name' => 'Bongabong Municipal Gym',
            'barangay' => 'Poblacion',
            'latitude' => 12.750400,
            'longitude' => 121.477000,
            'capacity' => 500,
            'contact_number' => '09123456789'
        ]);

        EvacuationCenter::create([
            'name' => 'Aplaya Elementary School',
            'barangay' => 'Aplaya',
            'latitude' => 12.745000,
            'longitude' => 121.480000,
            'capacity' => 200,
            'contact_number' => '09987654321'
        ]);

        // 3. Create a Test Alert
        Alert::create([
            'title' => 'Heavy Rainfall Warning',
            'message' => 'Orange rainfall warning issued for Bongabong.',
            'severity' => 'medium'
        ]);
    }
}