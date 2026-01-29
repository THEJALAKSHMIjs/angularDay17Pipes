import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'userTransform',
  standalone: true
})
export class UserTransformPipe implements PipeTransform {

  transform(users: any[], filterValue: string = ''): string[] {

    if (!users) return [];

    // Filter users by name or displayName
    const filteredUsers = users.filter(user =>
      user.name.toLowerCase().includes(filterValue.toLowerCase()) ||
      user.displayName.toLowerCase().includes(filterValue.toLowerCase())
    );

    // Transform data
    return filteredUsers.map(user => {
      const prefix = user.gender === 'Male' ? 'Mr.' : 'Ms.';
      const nameUpper = user.name.toUpperCase();
      const displayUpper = user.displayName.toUpperCase();

      return `${prefix} ${nameUpper} (${displayUpper})`;
    });
  }
}
