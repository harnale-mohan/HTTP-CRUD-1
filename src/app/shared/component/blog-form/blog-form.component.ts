import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BlogService } from '../../service/blog.service';
import { Iblog } from '../../models/blog';

@Component({
  selector: 'app-blog-form',
  templateUrl: './blog-form.component.html',
  styleUrls: ['./blog-form.component.scss']
})
export class BlogFormComponent implements OnInit {
  @ViewChild('blogForm') blogForm !: NgForm
  @Output() emitNewObj : EventEmitter<Iblog> = new EventEmitter<Iblog>()
  editId !: string
  isInEditMode : boolean = false

  constructor(
    private _blogService : BlogService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  onBlogAdd(){
    let newObj = this.blogForm.value
    this.blogForm.reset()

    this._blogService.onNewAdd(newObj)
      .subscribe({
        next: data=>{
        console.log(data);
        this.emitNewObj.emit({...newObj, id : data.name}) 
        }
      })
  }

  patchValue(){
    this._blogService.editBlogObs$
      .subscribe({
        next : data=>{
          this.blogForm.form.patchValue(data)
          this.isInEditMode = true
          this.editId = data.id
        }
      })
  }

  onUpdate(){
    let UPDATED_OBJ = {...this.blogForm.value, id : this.editId}
    this.isInEditMode = false
    this.blogForm.reset()

    this._blogService.onBlogUpdate(UPDATED_OBJ)
      .subscribe({
        next :data=>{
          this._blogService.setUpdateBlog(UPDATED_OBJ)
        }
      })
  }

}
