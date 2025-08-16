import { ProvisionRequestDto } from '../../dto/request';

export class ProvisionCommand {
  constructor(public readonly provisionData: ProvisionRequestDto) {}
}
