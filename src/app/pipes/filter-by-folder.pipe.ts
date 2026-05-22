import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterByFolder'
})
export class FilterByFolderPipe implements PipeTransform {

  transform(emails: any[], folder: string): any[] {
    if (!emails || !Array.isArray(emails)) {
      return [];
    }
    return emails.filter(email => email.folder === folder);
  }
}