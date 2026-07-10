import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { Country } from '../interfaces/country.interfaces';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private baseUrl= 'https://api.restcountries.com/countries/v5'
  private http= inject(HttpClient);

  private _continents= ['Africa','Americas','Asia','Europe','Oceania'];

  get continents(): string[]{
    return [...this._continents];
  } //esto me sirve como para crear una copia y si se modifica, no afecta el original


  getCountriesByContinent(continent:string): Observable<Country[]> {
    if(!continent) return of([]);

    console.log({continent});

    const url=`${this.baseUrl}?region=${continent}&response_fields=names.common,names.official,borders`;
    return this.http.get<Country[]>(url);
  }


  getCountryByAlphaCode(alphaCode: string){
    const url=`${this.baseUrl}/codes.alpha_3/${alphaCode}`;
    return this.http.get<Country[]>(url)
  }

  getCountryNamesByCodeArray(countryCodes:string[]): Observable<Country[]>{
    if(!countryCodes || countryCodes.length===0) return of([]);

    const countriesRequest: Observable<Country>[]=[];

    countryCodes.forEach(code=>{
      const request=this.getCountryByAlphaCode(code);
      countriesRequest.push(request);
    })

    return combineLatest(countriesRequest);
  }
}
