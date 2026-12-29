import { Component, Input, OnInit, OnChanges, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { MatSelectChange } from '@angular/material/select';

import moment from 'moment';

import { Estropada, EstropadakList } from '../shared/estropadak.model';
import { EstropadaService } from '../shared/estropada.service';
import { EstropadakNavegationService } from '../shared/estropadak-navegation.service';
import { LEAGUE_OPTIONS } from '../shared/utils';

@Component({
    selector: 'app-estropadak-hurrengoak-card',
    templateUrl: './estropadak-hurrengoak-card.component.html',
    styleUrls: ['./estropadak-hurrengoak-card.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class EstropadakHurrengoakCardComponent implements OnChanges {

  @Input() league;
  @Input() year;
  estropadak: any = [];
  leagueOptions = LEAGUE_OPTIONS;

  constructor(
    private estropadaService: EstropadaService,
    navigationService: EstropadakNavegationService,
    router: Router
  ) {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.league) {
      this.league = changes.league.currentValue;
    }
    if (changes.year) {
      this.year = changes.year.currentValue;
    }
    this.updateEstropadak(this.league, this.year);
  }

  updateEstropadak(league: string, year: string) {
    if (this.league && this.year) {
      this.estropadaService.getList(this.league, this.year)
      .subscribe((estropadak: EstropadakList) => {
        const date = moment();
        this.estropadak = estropadak.docs
          .filter((estropada: Estropada) => moment(estropada.data) >= date)
          .filter((estropada, index) => index < 4);
      });
    }
  }

  onChangeLeague(event: MatButtonToggleChange | MatSelectChange) {
    this.league = event.value;
    this.updateEstropadak(this.league, this.year);
  }

}
