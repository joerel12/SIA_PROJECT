<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user with role = 0
        User::updateOrCreate(
            ['email' => 'admin@bongabong.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('Admin123!'),
                'role' => 0, // Admin role
            ]
        );

        echo "Admin user created: admin@bongabong.com / Admin123!\n";
    }
}
