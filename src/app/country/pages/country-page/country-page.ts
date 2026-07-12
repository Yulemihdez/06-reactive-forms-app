import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { CountryService } from '../../services/country.service';
import { Continent, Country } from '../../interfaces/country.interfaces';
import { filter, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-country-page',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './country-page.html',
})
export class CountryPage {
  fb = inject(FormBuilder);
  countryService = inject(CountryService);

  continents = signal(this.countryService.continents);

  contriesByContinent = signal<Country[]>([])
  borders = signal<Country[]>([])


  myForm = this.fb.group({
    continent: ['', [Validators.required]],
    country: ['', [Validators.required]],
    borders: ['', [Validators.required]],
  });

  onFormChanged = effect((onCleanup) => {
    const continentSubscription = this.onContinentChanged();
    const countrySubscription = this.onCountryChanged();

    onCleanup(() => {
      continentSubscription.unsubscribe();
      countrySubscription.unsubscribe();
    });
  });


  onContinentChanged() {
    console.log('funciona el OncontinentChanged');
    return this.myForm.get('continent')!
      .valueChanges.pipe(
        tap(() => this.myForm.get('country')!.setValue('')),
        tap(() => this.myForm.get('borders')!.setValue('')),
        tap(() => {
          this.borders.set([]);
          this.contriesByContinent.set([]);
        }),
        switchMap((continent) => this.countryService.getCountriesByContinent(continent ?? ''))
      )
      .subscribe((continent) => {
        // this.contriesByContinent.set(continents); //todo:desestructrar continent pra sacar country y actializarlo en html
        console.log('subscribe del countinente', this.contriesByContinent());
      });
  }

  onCountryChanged() {
    return this.myForm.get('country')!.valueChanges
      .pipe(
        tap(() => this.myForm.get('borders')!.setValue('')),
        filter((value) => value!.length > 0),
        switchMap(alphaCode => this.countryService.getCountryByAlphaCode(alphaCode ?? '')
          ,)
        //  switchMap((country) => this.countryService.getCountryNamesByCodeArray(country.borders)
        //     )

      )
      .subscribe((borders) => {
        console.log({ borders });
        // this.borders.set(borders);
      });
  }


}

