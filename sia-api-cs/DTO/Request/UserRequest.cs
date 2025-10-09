using System;
using System.ComponentModel.DataAnnotations;

namespace sia_api_cs.DTO.Request;

public class UserRequest
{
    [Required]
    public string Username { get; set; }

    [Required]
    public string Email { get; set; }
  
    [Required]
    public int KelasId { get; set; }
}
