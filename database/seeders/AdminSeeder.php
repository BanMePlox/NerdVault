<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(['email' => 'admin@nerdvault.com'], [
            'name' => 'Admin',
            'email' => 'admin@nerdvault.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
        ]);
    }
}
