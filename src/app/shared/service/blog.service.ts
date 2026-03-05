import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iblog, IblogRes } from '../models/blog';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  BASE_URL : string = environment.BASE_URL
  BLOG_URL : string = `${this.BASE_URL}/blogs.json`

  constructor(
    private _http :HttpClient
  ) { }

  private editBlogSub$ : Subject<Iblog> = new Subject<Iblog>()
  editBlogObs$ : Observable<Iblog> = this.editBlogSub$.asObservable()

  private updateBlogSub$ : Subject<Iblog> = new Subject<Iblog>()
  updateBlogObs$ : Observable<Iblog> = this.updateBlogSub$.asObservable()

  setEditBlog(blog : Iblog){
    this.editBlogSub$.next(blog)
  }

   setUpdateBlog(blog : Iblog){
    this.updateBlogSub$.next(blog)
  }

  fetchAllBlogs(): Observable<any>{
    return this._http.get<any>(this.BLOG_URL)
                                              .pipe(
                                                map(obj =>{
                                                  let movieArr  = []
                                                  for(const key in obj){
                                                    movieArr.push({...obj[key], id : key})
                                                  }
                                                  return movieArr
                                                })
                                              )
  }

  onNewAdd(blog : IblogRes): Observable<IblogRes>{
    return this._http.post<IblogRes>(this.BLOG_URL, blog)
  }

  onBlogRemove(id : string): Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/blogs/${id}.json`
    return this._http.delete(REMOVE_URL)
  }

  onBlogUpdate(blog : Iblog): Observable<Iblog>{
    let UPDATE_URL = `${this.BASE_URL}/blogs/${blog.id}.json`
    return this._http.patch<Iblog>(UPDATE_URL, blog)
  }

}
