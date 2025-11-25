<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('alerts', function (Blueprint $table) {
            // Add the 'status' column as a string, default to 'active'
            $table->string('status')->default('active')->after('severity');
        });
    }

    public function down(): void
    {
        Schema::table('alerts', function (Blueprint $table) {
            // Drop the column if rolling back the migration
            $table->dropColumn('status');
        });
    }
};