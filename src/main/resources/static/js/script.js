$(document).ready(function() {
    let allUsers = []; // Τοπική αποθήκευση για γρήγορη εναλλαγή list/detail


    // ΠΛΟΗΓΗΣΗ (Home Page Buttons)

    $(document).on('click', '.btn-reg', function() {
        if ($(this).closest('#registrationForm').length === 0) {
                window.location.href = "register.html";
            }
    });

    $(document).on('click', '.btn-view', function() {
        window.location.href = "view-users.html";
    });



       // ΕΓΓΡΑΦΗ ΧΡΗΣΤΗ (register.html)

       if ($('#registrationForm').length > 0) {
           const urlParams = new URLSearchParams(window.location.search);
           const userIdToEdit = urlParams.get('id');

           // Αν υπάρχει ID στο URL, τραβάμε τα δεδομένα για να γεμίσει η φόρμα
           if (userIdToEdit) {
               $.getJSON('/api/users/' + userIdToEdit, function(user) {
                   // Γέμισμα βασικών στοιχείων με τα σωστά IDs
                   $('#firstName').val(user.firstName);
                   $('#lastName').val(user.lastName);
                   $('#gender').val(user.gender);
                   $('#birthdate').val(user.birthdate);

                   $('#userId').val(user.id);

                   // Γέμισμα Διεύθυνσης Σπιτιού
                   if (user.homeAddress) {
                       $('#homeStreet').val(user.homeAddress.street);
                       $('#homeNumber').val(user.homeAddress.number);
                       $('#homeCity').val(user.homeAddress.city);
                       $('#homeZip').val(user.homeAddress.zipCode);
                   }

                   // Γέμισμα Διεύθυνσης Εργασίας
                   if (user.workAddress) {
                       $('#workStreet').val(user.workAddress.street);
                       $('#workNumber').val(user.workAddress.number);
                       $('#workCity').val(user.workAddress.city);
                       $('#workZip').val(user.workAddress.zipCode);
                   }

                   // Αλλαγή κειμένου στο κουμπί
                   $('#registrationForm button[type="submit"]').text("Update User");
               });
           }

           $('#registrationForm').on('submit', function(event) {
               event.preventDefault();

               $('.error-msg').text('').hide();
                   $('input, select').removeClass('is-invalid');

               const userData = {
                   // Στέλνουμε το ID (αν υπάρχει) για να γίνει Update και όχι νέα εγγραφή
                   id: userIdToEdit || null,
                   firstName: $('#firstName').val(),
                   lastName: $('#lastName').val(),
                   gender: $('#gender').val(),
                   birthdate: $('#birthdate').val(),
                   homeAddress: {
                       street: $('#homeStreet').val(),
                       number: $('#homeNumber').val(),
                       city: $('#homeCity').val(),
                       zipCode: $('#homeZip').val()
                   },
                   workAddress: {
                       street: $('#workStreet').val(),
                       number: $('#workNumber').val(),
                       city: $('#workCity').val(),
                       zipCode: $('#workZip').val()
                   }
               };

               $.ajax({
                   url: '/api/users/save',
                   type: 'POST',
                   contentType: 'application/json',
                   data: JSON.stringify(userData),
                   success: function(response) {
                       const message = userIdToEdit ? "Η ενημέρωση ολοκληρώθηκε!" : "Η εγγραφή ολοκληρώθηκε!";
                       alert(message);
                       window.location.href = "view-users.html";
                   },
                  error: function(xhr) {
                              // 2. ΔΙΑΧΕΙΡΙΣΗ ΛΑΘΩΝ VALIDATION (Status 400)
                              if (xhr.status === 400) {
                                  let errors = xhr.responseJSON; // Εδώ είναι το Map από την Java

                                  $.each(errors, function(key, value) {
                                      // Εμφανίζουμε το μήνυμα στο σωστό span (π.χ. #error-firstName)
                                      $('#error-' + key).text(value).show();
                                      // Κοκκινίζουμε το πλαίσιο του input
                                      $('#' + key).addClass('is-invalid');
                                  });
                              } else {
                                  alert("Σφάλμα συστήματος: " + xhr.status);
                              }
                          }
               });
           });
       }



    // 3. ΔΙΑΧΕΙΡΙΣΗ ΠΙΝΑΚΑ & VIEW (view-users.html)

    if ($('#usersTable').length > 0) {

        function loadUsers() {
            $.getJSON('/api/users/all', function(data) {
                allUsers = data;
                let rows = "";
                $.each(data, function(index, user) {
                    rows += `
                        <tr>
                            <td>${user.firstName}</td>
                            <td>${user.lastName}</td>
                            <td style="text-align:center;">
                                <button class="btn-view-details" data-id="${user.id}"
                                    style="background:#007bff; color:white; border:none; padding:8px 15px; cursor:pointer; border-radius:4px;">
                                    View
                                </button>
                            </td>
                        </tr>`;
                });
                $('#usersTable tbody').html(rows);
            }).fail(function() {
                console.error("Αδυναμία σύνδεσης με το API.");
            });
        }

        loadUsers();

        $(document).on('click', '.btn-view-details', function() {
            const userId = $(this).data('id');
            const user = allUsers.find(u => u.id == userId);

            if (user) {
                const formatAddr = (addr) => {
                    if (!addr || (!addr.street && !addr.city)) return "Δεν δηλώθηκε";
                    return `${addr.street} ${addr.number || ''}, ${addr.city}, ΤΚ: ${addr.zipCode || '-'}`;
                };
                let html = `
                    <div style="text-align:left; line-height:1.6; color: black;">
                        <p><strong>Όνομα:</strong> ${user.firstName} ${user.lastName}</p>
                        <p><strong>Φύλο:</strong> ${user.gender || '-'}</p>
                        <p><strong>Ημ/νία Γέννησης:</strong> ${user.birthdate || '-'}</p>
                        <hr>
                        <h4 style="color:#007bff; margin-bottom:5px;">Διεύθυνση Σπιτιού</h4>
                        <p>${formatAddr(user.homeAddress)}</p>
                        <hr>
                        <h4 style="color:#007bff; margin-bottom:5px;">Διεύθυνση Εργασίας</h4>
                        <p>${formatAddr(user.workAddress)}</p>
                    </div>
                `;

                $('#userDetailsContent').html(html);
                $('#btnDeleteDetail').attr('data-id', user.id);
                $('#btnUpdateDetail').attr('data-id', user.id);
                $('#listView').hide();
                $('#detailView').fadeIn();
            }
        });

        $('#btnBack').on('click', function() {
            $('#detailView').hide();
            $('#listView').fadeIn();
        });

        $('#btnUpdateDetail').on('click', function() {
            const userId = $(this).attr('data-id');
            window.location.href = "register.html?id=" + userId;
        });

        $('#btnDeleteDetail').on('click', function() {
            const userId = $(this).attr('data-id');
            if (confirm("Προσοχή! Είστε σίγουροι ότι θέλετε να διαγράψετε τον χρήστη;")) {
                $.ajax({
                    url: '/api/users/delete/' + userId,
                    type: 'DELETE',
                    success: function() {
                        alert("Ο χρήστης διαγράφηκε.");
                        $('#btnBack').click();
                        loadUsers();
                    },
                    error: function() {
                        alert("Αποτυχία διαγραφής.");
                    }
                });
            }
        });
    }
});