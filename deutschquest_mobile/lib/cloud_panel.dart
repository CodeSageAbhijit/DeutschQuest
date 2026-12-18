part of 'main.dart';

const vault = FlutterSecureStorage();
Map syncProfile() {
  var m = jsonDecode(jsonEncode(db)) as Map;
  for (var name in [
    'notify',
    'exam',
    'chat',
    'lastReport',
    'examSummary',
    'sound',
    'motion',
    'pendingSet',
    'comprehension',
    'repair',
    'pending',
  ]) {
    m.remove(name);
  }
  if (m['stats'] is Map) {
    m['stats'].removeWhere((k, v) => v['total'] == 0);
  }
  m.removeWhere((k, v) => (v is Map && v.isEmpty) || (v is List && v.isEmpty));
  return m;
}

extension CloudPanel on _Quest {
  Future<void> initCloud() async {
    try {
      final stored = await vault.read(key: scope('dq-cloud'));
      if (stored != null && mounted) {
        link = Cloud.load(jsonDecode(stored));
        cloudStatus = 'Connected';
        refresh();
        await synchronize();
      }
    } catch (_) {
      cloudStatus = 'Could not load saved connection';
    }
  }

  void scheduleCloud() {
    if (link == null || resolving != null) return;
    syncTimer?.cancel();
    syncTimer = Timer(const Duration(seconds: 3), () => synchronize());
  }

  bool get safeSync =>
      !locked &&
      paper == null &&
      !busy &&
      [
        'Today',
        'Settings',
        'Cloud',
        'Stats',
        'Result',
        'Learn',
        'Exams',
        'Passport',
      ].contains(page);
  Future<void> synchronize({String? choice}) async {
    var server = link;
    if (server == null ||
        syncing ||
        !mounted ||
        resolving != null && choice == null)
      return;
    if (!safeSync) {
      cloudStatus = 'Sync resumes after training';
      refresh();
      return;
    }
    var local = syncProfile();
    syncing = true;
    cloudStatus = 'Syncing…';
    refresh();
    try {
      var base = prefs.getString(scope('cloudBase'));
      var output = await server.exchange(
        local,
        base,
        fresh:
            base == null &&
            xp == 0 &&
            count == 0 &&
            history.isEmpty &&
            db['level'] == null &&
            events.isEmpty,
        resolution: choice,
        expected: resolving?.stamp,
      );
      if (!mounted || server != link) return;
      if (!safeSync || jsonEncode(local) != jsonEncode(syncProfile())) {
        cloudStatus = 'Changes pending';
        scheduleCloud();
        return;
      }
      if (!identical(output, local)) {
        var device = {
          for (var k in [
            'notify',
            'chat',
            'lastReport',
            'examSummary',
            'motion',
            'sound',
          ])
            if (db.containsKey(k)) k: db[k],
        };
        db = {...output, ...device};
        chapter = rank * 8;
        await prefs.setString(scope('profile'), jsonEncode(db));
        if (locked) page = 'Checkpoint';
      }
      resolving = null;
      await prefs.setString(scope('cloudBase'), await Cloud.digest(output));
      cloudStatus = 'Synced at ${DateTime.now().toString().substring(11, 16)}';
    } on Conflict catch (c) {
      resolving = c;
      cloudStatus = c.message;
    } on SyncFailure catch (e) {
      cloudStatus = e.message;
    } catch (_) {
      cloudStatus = 'Could not sync. Check connection settings.';
    } finally {
      syncing = false;
      refresh();
    }
  }

  Future<void> connectCloud() async {
    var settings = {
      'folder': folder.text.trim(),
      'login': login.text.trim(),
      'password': password.text,
      'secret': secret.text.trim(),
    };
    try {
      var server = Cloud.load(settings);
      await vault.write(key: scope('dq-cloud'), value: jsonEncode(settings));
      await prefs.remove(scope('cloudBase'));
      link = server;
      resolving = null;
      password.clear();
      secret.clear();
      await synchronize();
    } on SyncFailure catch (e) {
      cloudStatus = e.message;
    } catch (_) {
      cloudStatus = 'Could not save settings. Check URL and secure storage.';
    }
    refresh();
  }

  Future<void> disconnectCloud() async {
    try {
      await vault.delete(key: scope('dq-cloud'));
      await prefs.remove(scope('cloudBase'));
      link = null;
      resolving = null;
      cloudStatus = 'Disconnected · both copies retained';
      refresh();
    } catch (_) {
      msg('Could not remove this device connection.');
    }
  }

  List<Widget> cloudView() {
    Widget entry(
      String label,
      TextEditingController c, {
      bool hidden = false,
    }) => TextField(
      controller: c,
      obscureText: hidden,
      enableSuggestions: false,
      autocorrect: false,
      decoration: InputDecoration(labelText: label),
    );
    return [
      title('Cloud sync'),
      glass([
        tag('Encrypted WebDAV'),
        text(cloudStatus, 16, mint),
        if (syncing) const LinearProgressIndicator(),
        text(
          'Sync scores, learning history and rewards between Android devices. Recordings, chats, reminders, exam answers and active checks stay here. Sync waits for mandatory training to finish.',
          14,
          sub,
        ),
        if (link == null) ...[
          text(
            'Use an existing HTTPS WebDAV folder with strong ETags. Save the generated key separately and enter it on your other device. Losing it makes the cloud copy unreadable.',
            14,
            sub,
          ),
          entry('Direct WebDAV folder URL', folder),
          entry('Account', login),
          entry('App password', password, hidden: true),
          entry('Sync key · save privately', secret),
          button('Generate key for new vault', () async {
            secret.text = await Cloud.newKey();
          }),
          button('Connect and sync', connectCloud, true),
        ] else if (!syncing) ...[
          if (resolving != null) ...[
            text(
              'Device · $xp XP, $count rounds\nCloud · ${resolving!.remote['xp'] ?? 0} XP, ${resolving!.remote['count'] ?? 0} rounds',
            ),
            text(
              'Choosing replaces the other progress copy. Disconnect to keep them separate.',
              14,
              gold,
            ),
            button(
              'Replace device with cloud',
              () => synchronize(choice: 'remote'),
            ),
            button(
              'Replace cloud with device',
              () => synchronize(choice: 'local'),
            ),
          ] else
            button('Sync now', synchronize, true),
          button('Show recovery key', () async {
            var value = await vault.read(key: scope('dq-cloud'));
            if (value != null && mounted) {
              showDialog(
                context: context,
                builder: (c) => AlertDialog(
                  title: const Text('Keep this private'),
                  content: SelectableText(jsonDecode(value)['secret']),
                ),
              );
            }
          }),
          button('Disconnect this device', disconnectCloud),
        ],
      ]),
    ];
  }
}
