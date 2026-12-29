import {expect} from 'chai';
import {participantUrl, readInvitation} from '@/client/utils/invitation';

describe('Room invitations', () => {
  it('creates separate links for players and spectators using the active server', () => {
    const player = participantUrl('pa13579');
    const spectator = participantUrl('sa24680');
    expect(player).eq(new URL('player?id=pa13579', window.location.href).href);
    expect(spectator).eq(new URL('spectator?id=sa24680', window.location.href).href);
    expect(readInvitation(' ' + player + ' ')).eq(player);
    expect(readInvitation(spectator)).eq(spectator);
  });

  it('rejects organizer links, invalid seats and links to other servers', () => {
    expect(readInvitation('game?id=ga123')).eq(undefined);
    expect(readInvitation('spectator?id=pa123')).eq(undefined);
    expect(readInvitation('player?id=invalid')).eq(undefined);
    expect(readInvitation('https://example.invalid/player?id=pa123')).eq(undefined);
  });
});
