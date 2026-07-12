import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { Continent, Country } from '../interfaces/country.interfaces';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private baseUrl = 'https://api.restcountries.com/countries/v5'

  private http = inject(HttpClient);

  private _continents = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  get continents(): string[] {
    return [...this._continents];
  } //esto me sirve como para crear una copia y si se modifica, no afecta el original


  getCountriesByContinent(continent: string): Observable<Country[]> {
    console.log('getCountriesByContinent:', continent);

    if (!continent) return of([]);
    const headers = new HttpHeaders({
      Authorization: 'Bearer rc_live_2e4493ea55f648dbb357ef2a7d6fd8e8',
      Accept: '*/*'
    });

    const url = `${this.baseUrl}?region=${continent}&response_fields=names.common,names.official,borders`;
    const response = this.http.get<Country[]>(url, { headers });
    console.log('respuesta de country:', response);

    return response;
  }


  getCountryByAlphaCode(alphaCode: string) {
    const url = `${this.baseUrl}/codes.alpha_3/${alphaCode}`;
    return this.http.get<Continent[]>(url)
  }

  getCountryNamesByCodeArray(countryCodes: string[]): Observable<Continent[]> {
    if (!countryCodes || countryCodes.length === 0) return of([]);

    const countriesRequest: Observable<Continent>[] = [];

    countryCodes.forEach(code => {
      const request = this.getCountryByAlphaCode(code);
      // countriesRequest.push(request);
    })

    return combineLatest(countriesRequest);
  }
}
