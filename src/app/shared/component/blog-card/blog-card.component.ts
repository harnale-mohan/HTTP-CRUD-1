import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Iblog } from '../../models/blog';
import { BlogService } from '../../service/blog.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-blog-card',
  templateUrl: './blog-card.component.html',
  styleUrls: ['./blog-card.component.scss']
})
export class BlogCardComponent implements OnInit {
  @Input() blog !: Iblog
  @Output() emitRemoveBlog: EventEmitter<string> = new EventEmitter<string>()
  constructor(
    private _blogSservice: BlogService,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are You Sure You Want To Delete That Blog With Id ${id}`
    matConfig.width = '600px'
    matConfig.disableClose = true

    let matDialogRef = this._matDialog.open(GetconfirmComponent, matConfig)

    matDialogRef.afterClosed().subscribe(flag => {
      if (flag) {
        this._blogSservice.onBlogRemove(id)
          .subscribe({
            next: data => {
              console.log(data);
              this.emitRemoveBlog.emit(id)
            }
          })
      }
    })

  }

  onEdit(blog : Iblog){
    this._blogSservice.setEditBlog(blog)
  }

}
