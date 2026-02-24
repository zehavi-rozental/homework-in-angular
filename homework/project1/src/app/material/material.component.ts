import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
// קומפוננטה להצגת בחירת תפריט קייטרינג בעזרת Angular Material
@Component({
  selector: 'app-material',
  templateUrl: './material.component.html',
  styleUrls: ['./material.component.css'],
  // ייבוא מודולי Material ישירות לקומפוננטה (standalone component)
  standalone: true,
  imports: [CommonModule, MatExpansionModule, MatListModule, MatCheckboxModule]
})
export class MaterialComponent {
  // הגדרת רשימת הכותרות והפריטים תחת כל אחת
  categories = [
    {
      title: 'סלטים',
      items: [
        { name: 'סלט ירקות קלאסי', selected: false },
        { name: 'סלט טבולה', selected: false },
        { name: 'סלט חומוס וירקות', selected: false }
      ]
    },
    {
      title: 'מנה פתיחה',
      items: [
        { name: 'מיני כיסונים במילוי גבינות', selected: false },
        { name: 'סלמון', selected: false }
      ]
    },
    {
      title: 'מנה עיקרית',
      items: [
        { name: 'עוף בשום ועשבי תיבול', selected: false },
        { name: 'סטייק פילה בקר', selected: false },
        { name: 'מוקפץ ירקות טבעוני', selected: false }
      ]
    },
    {
      title: 'תוספות',
      items: [
        { name: 'אורז בסמטי', selected: false },
        { name: 'תפו"א אפוי עם עשבי תיבול', selected: false }
      ]
    },
    {
      title: 'מנה אחרונה',
      items: [
        { name: 'עוגת שוקולד שוקולדית', selected: false },
        { name: 'מוס פירות יער', selected: false }
      ]
    }
  ];

  // מחזיר את סכום הפריטים שנבחרו בכל הקטגוריות
  get selectedCount(): number {
    return this.categories.reduce((acc, cat) => {
      return acc + cat.items.filter(i => i.selected).length;
    }, 0);
  }

  // משנה את סטטוס הבחירה של פריט
  setSelected(item: { selected: boolean }, checked: boolean) {
    item.selected = checked;
  }
}
