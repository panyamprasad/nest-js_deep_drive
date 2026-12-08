import { Controller, Get } from '@nestjs/common';
import { Profile } from './profile.entity';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}


    @Get()
  public async getProfile() {
        const profile = await this.profileService.getAllProfiles();
        return profile;
    }
}
