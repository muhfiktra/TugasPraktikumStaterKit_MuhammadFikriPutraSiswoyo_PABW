<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Biodata extends Model
{
      protected $fillable = [
        'nama',
        'tempat_lahir',
        'tanggal_lahir'
    ];
}
